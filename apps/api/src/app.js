import express from "express";
import cors from "cors";
import { users, projects, tasks, organizations } from "./data.js";
import { authenticate, allowRoles } from "./auth.js";

export const app = express();
app.use(cors({ origin: process.env.WEB_ORIGIN || "http://localhost:3000" }));
app.use(express.json({ limit: "1mb" }));
app.use((req, res, next) => { req.requestId = crypto.randomUUID(); res.setHeader("x-request-id", req.requestId); next(); });

app.get("/health", (_req, res) => res.json({ status: "ok", service: "worksphere-api" }));

app.post("/api/v1/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Enter a valid email and password." } });
  }
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) return res.status(401).json({ error: { code: "INVALID_CREDENTIALS", message: "Email or password is incorrect." } });
  return res.json({ token: user.id, user: publicUser(user) });
});

function publicUser(user) {
  const { password, ...safe } = user;
  return safe;
}

app.get("/api/v1/me", authenticate, (req, res) => res.json({ user: publicUser(req.user) }));

app.get("/api/v1/organizations", authenticate, (req, res) => {
  const visible = req.user.role === "platform_admin" ? organizations : organizations.filter(o => o.id === req.user.organizationId);
  res.json({ data: visible });
});

app.get("/api/v1/projects", authenticate, (req, res) => {
  const visible = req.user.role === "platform_admin" ? projects : projects.filter(p => p.organizationId === req.user.organizationId);
  res.json({ data: visible });
});

app.post("/api/v1/projects", authenticate, allowRoles("platform_admin", "org_owner", "project_manager"), (req, res) => {
  const { name, description = "" } = req.body || {};
  if (typeof name !== "string" || name.trim().length < 3 || name.length > 100) {
    return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Project name must be 3–100 characters." } });
  }
  const project = { id: `p-${crypto.randomUUID().slice(0,8)}`, organizationId: req.user.organizationId, name: name.trim(), description: String(description).slice(0,500), status: "Planning", progress: 0, owner: req.user.name };
  projects.push(project);
  res.status(201).json({ data: project });
});

app.get("/api/v1/tasks", authenticate, (req, res) => {
  const visible = req.user.role === "platform_admin" ? tasks : tasks.filter(t => t.organizationId === req.user.organizationId);
  res.json({ data: visible });
});

app.patch("/api/v1/tasks/:id", authenticate, (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task || (req.user.role !== "platform_admin" && task.organizationId !== req.user.organizationId)) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "Task was not found." } });
  }
  if (req.user.role === "team_member" && task.assignee !== req.user.name) {
    return res.status(403).json({ error: { code: "FORBIDDEN", message: "You can update only tasks assigned to you." } });
  }
  const allowed = ["To do", "In progress", "In review", "Done"];
  if (!allowed.includes(req.body?.status)) return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Choose a valid task status." } });
  task.status = req.body.status;
  res.json({ data: task });
});

app.post("/api/v1/assistant", authenticate, async (req, res) => {
  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (!question || question.length > 1000) return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Enter a question up to 1,000 characters." } });
  const tenantProjects = projects.filter(p => req.user.role === "platform_admin" || p.organizationId === req.user.organizationId);
  const context = tenantProjects.map(p => `${p.name}: ${p.status}, ${p.progress}% complete`).join("; ");
  const provider = process.env.AI_PROVIDER || "local";
  if (provider === "openai-compatible" && process.env.AI_API_KEY) {
    try {
      const base = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      const response = await fetch(`${base}/chat/completions`, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.AI_API_KEY}` },
        body: JSON.stringify({ model: process.env.AI_MODEL || "gpt-4o-mini", messages: [
          { role: "system", content: `You are WorkSphere's project assistant. Answer using only this authorized project context: ${context}. If context is insufficient, say so. Do not execute actions.` },
          { role: "user", content: question }
        ], temperature: 0.2 })
      });
      clearTimeout(timeout);
      if (!response.ok) throw new Error("provider_error");
      const body = await response.json();
      return res.json({ answer: body.choices?.[0]?.message?.content || "I could not generate a response.", mode: "provider", sources: tenantProjects.map(p => ({ id: p.id, name: p.name })) });
    } catch {
      return res.json({ answer: `The AI provider is unavailable. Here is a local project snapshot: ${context || "No project records are available."}`, mode: "fallback", sources: tenantProjects.map(p => ({ id: p.id, name: p.name })) });
    }
  }
  return res.json({ answer: `Local demo assistant (not a live LLM): I can see these projects for your access scope: ${context || "No project records are available."}. For “${question}”, review the listed project status and ask your project manager for decisions that require more context.`, mode: "fallback", sources: tenantProjects.map(p => ({ id: p.id, name: p.name })) });
});

app.use((err, _req, res, _next) => {
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Something went wrong. Please try again." } });
});

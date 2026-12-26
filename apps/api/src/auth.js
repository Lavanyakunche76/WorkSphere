import { users } from "./data.js";

export function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const user = users.find(u => u.id === token);
  if (!user) return res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Please sign in to continue." } });
  req.user = user;
  next();
}

export function allowRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: { code: "FORBIDDEN", message: "You do not have permission to perform this action." } });
    next();
  };
}

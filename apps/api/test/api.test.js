import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";

let server, base;
test("API assessment checks", async (t) => {
  server = app.listen(0);
  await new Promise(resolve => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  t.after(() => server.close());

  await t.test("health endpoint succeeds", async () => {
    const r = await fetch(`${base}/health`);
    assert.equal(r.status, 200);
    assert.equal((await r.json()).status, "ok");
  });

  await t.test("login rejects invalid input", async () => {
    const r = await fetch(`${base}/api/v1/auth/login`, { method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify({email:"bad",password:""}) });
    assert.equal(r.status, 400);
  });

  await t.test("login and tenant-scoped project list", async () => {
    const login = await fetch(`${base}/api/v1/auth/login`, { method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify({email:"owner@acme.demo",password:"worksphere-demo"}) });
    const {token} = await login.json();
    const r = await fetch(`${base}/api/v1/projects`, { headers:{authorization:`Bearer ${token}`} });
    const body = await r.json();
    assert.equal(r.status, 200);
    assert.ok(body.data.every(p => p.organizationId === "org-acme"));
    assert.ok(!body.data.some(p => p.id === "p-secret"));
  });

  await t.test("unauthenticated request is rejected", async () => {
    const r = await fetch(`${base}/api/v1/tasks`);
    assert.equal(r.status, 401);
  });
});

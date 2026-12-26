export const users = [
  { id: "u-admin", name: "Platform Admin", email: "admin@worksphere.demo", password: "worksphere-demo", role: "platform_admin", organizationId: null },
  { id: "u-owner", name: "Ava Owner", email: "owner@acme.demo", password: "worksphere-demo", role: "org_owner", organizationId: "org-acme" },
  { id: "u-manager", name: "Maya Manager", email: "manager@acme.demo", password: "worksphere-demo", role: "project_manager", organizationId: "org-acme" },
  { id: "u-member", name: "Noah Member", email: "member@acme.demo", password: "worksphere-demo", role: "team_member", organizationId: "org-acme" },
  { id: "u-other", name: "Other Org User", email: "owner@northstar.demo", password: "worksphere-demo", role: "org_owner", organizationId: "org-northstar" }
];

export const organizations = [
  { id: "org-acme", name: "Acme Studio" },
  { id: "org-northstar", name: "Northstar Labs" }
];

export const projects = [
  { id: "p-launch", organizationId: "org-acme", name: "Website launch", description: "Prepare the new customer website.", status: "In progress", progress: 68, owner: "Maya Manager" },
  { id: "p-mobile", organizationId: "org-acme", name: "Mobile onboarding", description: "Improve the first-run experience.", status: "Planning", progress: 24, owner: "Maya Manager" },
  { id: "p-secret", organizationId: "org-northstar", name: "Northstar migration", description: "Private tenant project.", status: "In progress", progress: 45, owner: "Other Org User" }
];

export const tasks = [
  { id: "t-design", projectId: "p-launch", organizationId: "org-acme", title: "Approve landing page design", status: "In review", assignee: "Noah Member", dueDate: "2026-12-30" },
  { id: "t-api", projectId: "p-launch", organizationId: "org-acme", title: "Connect signup API", status: "In progress", assignee: "Maya Manager", dueDate: "2027-01-04" },
  { id: "t-copy", projectId: "p-mobile", organizationId: "org-acme", title: "Write onboarding copy", status: "To do", assignee: "Noah Member", dueDate: "2027-01-08" }
];

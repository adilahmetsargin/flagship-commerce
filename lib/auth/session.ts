import type { SessionUser } from "@/types";

export const demoUsers: SessionUser[] = [
  {
    id: "usr_admin",
    email: "admin@commerce.dev",
    name: "Admin User",
    role: "admin"
  },
  {
    id: "usr_customer",
    email: "customer@commerce.dev",
    name: "Customer",
    role: "user"
  }
];

export function getDemoSession(role: "admin" | "user" = "admin"): SessionUser {
  return demoUsers.find((user) => user.role === role) ?? demoUsers[0];
}

export function canAccessAdmin(user?: SessionUser | null) {
  return user?.role === "admin";
}

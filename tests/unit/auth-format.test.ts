import { canAccessAdmin, getDemoSession } from "@/lib/auth/session";
import { formatCurrency } from "@/lib/utils/format";
import { loginSchema } from "@/lib/validations/auth";

describe("auth and formatting utilities", () => {
  it("resolves demo sessions and admin access", () => {
    expect(getDemoSession("admin").role).toBe("admin");
    expect(canAccessAdmin(getDemoSession("admin"))).toBe(true);
    expect(canAccessAdmin(getDemoSession("user"))).toBe(false);
    expect(canAccessAdmin(null)).toBe(false);
  });

  it("formats currency consistently", () => {
    expect(formatCurrency(1299)).toBe("$1,299.00");
  });

  it("validates login payloads", () => {
    expect(loginSchema.safeParse({ email: "admin@commerce.dev", password: "password123" }).success).toBe(true);
    expect(loginSchema.safeParse({ email: "bad", password: "short" }).success).toBe(false);
  });
});

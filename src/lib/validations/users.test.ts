import { createUserSchema, newPasswordSchema } from "./users";

const base = { full_name: "Sana", email: "sana@reeload.test", phone: "", password: "long-enough", role: "sales", kind: "", base_city: "" };

describe("new user input", () => {
  it("accepts a sales user without a city", () => {
    expect(createUserSchema.safeParse(base).success).toBe(true);
  });
  it("wants a valid email and an 8 character password", () => {
    expect(createUserSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
    expect(createUserSchema.safeParse({ ...base, password: "short" }).success).toBe(false);
  });
  it("wants a base city for reelmakers only", () => {
    expect(createUserSchema.safeParse({ ...base, role: "reelmaker" }).success).toBe(false);
    expect(createUserSchema.safeParse({ ...base, role: "reelmaker", base_city: "Pune" }).success).toBe(true);
  });
  it("checks a reset password", () => {
    expect(newPasswordSchema.safeParse({ password: "short" }).success).toBe(false);
    expect(newPasswordSchema.safeParse({ password: "long-enough" }).success).toBe(true);
  });
});

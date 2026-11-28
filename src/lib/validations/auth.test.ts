import { changePasswordSchema, loginSchema, loginTypeOf } from "./auth";

describe("login input", () => {
  it("needs both fields and trims the identifier", () => {
    expect(loginSchema.safeParse({ identifier: "  ", password: "x" }).success).toBe(false);
    expect(loginSchema.safeParse({ identifier: "a@b.co", password: "" }).success).toBe(false);
    expect(loginSchema.parse({ identifier: " a@b.co ", password: "x" }).identifier).toBe("a@b.co");
  });
  it("tells an email from a phone number", () => {
    expect(loginTypeOf("admin@reeload.test")).toBe("EMAIL_PASSWORD");
    expect(loginTypeOf("+919876500001")).toBe("PHONE_PASSWORD");
  });
});

describe("change password input", () => {
  it("wants 8 characters and a matching repeat", () => {
    expect(changePasswordSchema.safeParse({ current: "a", next: "short", again: "short" }).success).toBe(false);
    expect(changePasswordSchema.safeParse({ current: "a", next: "long-enough", again: "different" }).success).toBe(false);
    expect(changePasswordSchema.safeParse({ current: "a", next: "long-enough", again: "long-enough" }).success).toBe(true);
  });
});

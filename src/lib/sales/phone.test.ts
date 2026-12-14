import { mobileDigits } from "./phone";

describe("mobileDigits", () => {
  it("drops spaces and the country code", () => {
    expect(mobileDigits("+91 98663 21457")).toBe("9866321457");
    expect(mobileDigits("98663-21457")).toBe("9866321457");
  });
  it("leaves a short or long number for validation to refuse", () => {
    expect(mobileDigits("98663 2145")).toBe("986632145");
    expect(mobileDigits("9198663214")).toBe("9198663214");
  });
});

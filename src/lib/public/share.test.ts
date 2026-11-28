import { shareProblem } from "./share";

describe("shareProblem", () => {
  it("says expired for 410, wait for 429, try later for a dropped connection, and not valid otherwise", () => {
    expect(shareProblem(410)).toEqual({ message: "This link has expired", expired: true });
    expect(shareProblem(429).message).toMatch(/Wait a minute/);
    expect(shareProblem(0).message).toMatch(/Try again in a moment/);
    expect(shareProblem(503).message).toMatch(/Try again in a moment/);
    expect(shareProblem(404).message).toBe("This link is not valid");
  });
});

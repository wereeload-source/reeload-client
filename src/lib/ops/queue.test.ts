import { startsInLabel } from "./queue";

describe("how soon a shoot starts", () => {
  it("marks anything inside 48 hours as urgent", () => {
    expect(startsInLabel(23.2)).toEqual({ text: "23 h · urgent", urgent: true });
    expect(startsInLabel(72)).toEqual({ text: "3 days", urgent: false });
    expect(startsInLabel(-1).urgent).toBe(true);
    expect(startsInLabel(null).text).toBe("No date");
  });
});

import { choiceParam, dateParam, monthParam, textParam } from "./index";

describe("address values", () => {
  it("keeps a valid date or month and falls back otherwise", () => {
    expect(dateParam("2026-11-28", "2026-01-01")).toBe("2026-11-28");
    expect(dateParam("28/11/2026", "2026-01-01")).toBe("2026-01-01");
    expect(dateParam(null, "2026-01-01")).toBe("2026-01-01");
    expect(monthParam("2026-11", "2026-01")).toBe("2026-11");
    expect(monthParam("2026-13", "2026-01")).toBe("2026-01");
  });
  it("keeps only allowed choices and caps search text", () => {
    expect(choiceParam("paid", ["all", "paid"], "all")).toBe("paid");
    expect(choiceParam("nope", ["all", "paid"], "all")).toBe("all");
    expect(textParam("x".repeat(200))).toHaveLength(80);
    expect(textParam(null)).toBe("");
  });
});

import { appLink, cleanPath, jobHref, receiptHref, safeNext, shootHref } from "./links";

const id = "cfa53531-839b-40f6-90c8-ff986c9a7b12";

describe("record links in the static app", () => {
  it("puts the id in the query string", () => {
    expect(jobHref(id)).toBe(`/jobs/view?id=${id}`);
    expect(shootHref(id)).toBe(`/m/shoot?id=${id}`);
    expect(receiptHref(id)).toBe(`/payments/receipt?id=${id}`);
  });
  it("turns notices saved with the old path shapes into the new ones", () => {
    expect(appLink(`/m/shoots/${id}`)).toBe(shootHref(id));
    expect(appLink(`/jobs/${id}`)).toBe(jobHref(id));
    expect(appLink("/assign")).toBe("/assign");
    expect(appLink(`/m/shoot?id=${id}`)).toBe(`/m/shoot?id=${id}`);
  });
  it("drops the trailing slash the export adds", () => {
    expect(cleanPath("/jobs/")).toBe("/jobs");
    expect(cleanPath("/")).toBe("/");
  });
});

describe("safeNext", () => {
  it("only allows paths on this site", () => {
    expect(safeNext("/jobs?s=paid")).toBe("/jobs?s=paid");
    expect(safeNext("https://evil.example")).toBe("/");
    expect(safeNext("//evil.example")).toBe("/");
    expect(safeNext("/\\evil.example")).toBe("/");
    expect(safeNext("/login?next=/x")).toBe("/");
    expect(safeNext(null)).toBe("/");
  });
});

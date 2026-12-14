import { crumbsFor } from "./crumbs";

describe("breadcrumbs", () => {
  it("names known pages and lets a screen name the leaf", () => {
    expect(crumbsFor("/jobs/")).toEqual({ section: "Jobs", page: "All jobs" });
    expect(crumbsFor("/jobs/view/", "RL-1004")).toEqual({ section: "Jobs", page: "RL-1004" });
    expect(crumbsFor("/payments")).toEqual({ section: "Payments", page: undefined });
  });
});

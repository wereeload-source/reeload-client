import { filesText, jobTone } from "./status";

describe("job status display", () => {
  it("gives each status a tone and unknown ones a neutral one", () => {
    expect(jobTone("uploaded")).toBe("info");
    expect(jobTone("confirmed")).toBe("brand");
    expect(jobTone("nonsense")).toBe("neutral");
  });
  it("words the files column and marks late files", () => {
    expect(filesText({ kind: "raw_late", hours_late: 17 })).toEqual({ text: "Raw · 17 h late", late: true });
    expect(filesText(null)).toEqual({ text: "—", late: false });
  });
});

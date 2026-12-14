import { noticeTone, noticeTopic } from "./notices";

describe("noticeTone", () => {
  it("picks the colour from the title", () => {
    expect(noticeTone("Price change approved")).toBe("ok");
    expect(noticeTone("Price change rejected")).toBe("bad");
    expect(noticeTone("Extra time to decide")).toBe("warn");
    expect(noticeTone("Check-in needs approval")).toBe("warn");
    expect(noticeTone("Job paid, link not sent")).toBe("ok");
    expect(noticeTone("Reelmaker assigned")).toBe("info");
  });

  it("picks the subject for the icon", () => {
    expect(noticeTopic("Reelmaker declined")).toBe("people");
    expect(noticeTopic("Raw files overdue")).toBe("late");
    expect(noticeTopic("Job paid, link not sent")).toBe("money");
    expect(noticeTopic("Files ready for review")).toBe("files");
    expect(noticeTopic("Check-in needs approval")).toBeNull();
  });
});

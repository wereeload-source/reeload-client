import { describe, expect, it } from "vitest";
import { linkContents, maskLink } from "./share";

const file = (kind: "raw" | "edited", content_type: string) => ({ kind, content_type });

describe("download link text", () => {
  it("counts what the link would hold", () => {
    const files = [file("edited", "video/mp4"), file("edited", "video/mp4"), file("edited", "image/jpeg"), file("raw", "video/mp4")];
    expect(linkContents(files, false)).toBe("2 edited reels and 1 photo");
    expect(linkContents(files, true)).toBe("2 edited reels, 1 photo and 1 raw file");
    expect(linkContents([], false)).toBe("No edited files yet");
  });

  it("hides the middle of the key", () => {
    expect(maskLink("https://app.example/d/#7fK2abcdefq9Xa")).toBe("…/d/7fK2…q9Xa");
    expect(maskLink("https://app.example/d/")).toBe("…/d/");
  });
});

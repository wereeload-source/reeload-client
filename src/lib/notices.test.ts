import { noticeTone } from "./notices";

describe("noticeTone", () => {
  it("picks the icon from the title", () => {
    expect(noticeTone("Price change approved")).toBe("ok");
    expect(noticeTone("Price change rejected")).toBe("bad");
    expect(noticeTone("Extra time to decide")).toBe("warn");
    expect(noticeTone("Reelmaker assigned")).toBe("info");
  });
});

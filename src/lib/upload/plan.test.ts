import { planShrink, resizeFor, shrunkName, sourceKey } from "./plan";

const MB = 1024 * 1024;
const video = { size: 1500 * MB, duration: 240, width: 2160, height: 3840, fps: 30, hdr: false };

describe("planShrink", () => {
  it("shrinks a 4K video to 1080 wide and about a sixth of the size", () => {
    const plan = planShrink(video);
    expect(plan).toMatchObject({ action: "shrink", bitrate: 8_000_000, resize: { width: 1080 } });
    expect(plan.action === "shrink" && plan.estimate / video.size).toBeLessThan(0.2);
  });

  it("gives fast footage more bits", () => {
    expect(planShrink({ ...video, fps: 60 })).toMatchObject({ bitrate: 12_000_000 });
  });

  it("leaves a video that would not get much smaller, or is small anyway", () => {
    expect(planShrink({ ...video, size: 260 * MB })).toMatchObject({ action: "keep", reason: "already-small" });
    expect(planShrink({ ...video, size: 40 * MB, duration: 5 })).toMatchObject({ action: "keep", reason: "already-small" });
  });

  it("does not change HDR colours without asking", () => {
    expect(planShrink({ ...video, hdr: true })).toMatchObject({ action: "keep", reason: "hdr" });
  });

  it("cannot plan for a video with no length", () => {
    expect(planShrink({ ...video, duration: 0 })).toEqual({ action: "keep", reason: "unreadable" });
  });
});

describe("naming and sizes", () => {
  it("never scales up", () => {
    expect(resizeFor(720, 1280)).toEqual({});
    expect(resizeFor(3840, 2160)).toEqual({ height: 1080 });
  });

  it("names the small copy and remembers which file it came from", () => {
    expect(shrunkName("IMG_0012.MOV", "ab12")).toBe("IMG_0012-small-ab12.mp4");
    expect(sourceKey({ name: "a/b.mov", size: 7 })).toBe("7-a_b.mov");
  });
});

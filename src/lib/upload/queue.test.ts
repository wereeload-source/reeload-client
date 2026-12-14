import { createUploadQueue, type QueueDeps } from "./queue";

const file = (name: string, size = 10) => new File(["x".repeat(size)], name, { type: "video/mp4" });
const flush = () => new Promise((r) => setTimeout(r, 0));

function setup(over: Partial<QueueDeps> = {}) {
  const sent: string[] = [];
  const state = { online: true };
  const deps: QueueDeps = {
    prepare: vi.fn(async () => ({ result: "shrunk" as const, file: file("small.mp4", 2) })),
    send: vi.fn(async ({ file: f }) => void sent.push(f.name)),
    discard: vi.fn(async () => undefined),
    restore: vi.fn(async () => []),
    forget: vi.fn(async () => undefined),
    online: () => state.online,
    isConnectionProblem: (e) => e instanceof TypeError,
    message: (e) => (e as Error).message,
    ...over,
  };
  const queue = createUploadQueue(deps);
  return { queue, deps, sent, state, states: () => queue.snapshot().map((i) => i.state) };
}

describe("upload queue", () => {
  it("sends the small copy and then removes it from the phone", async () => {
    const { queue, deps, sent, states } = setup();
    queue.add("j1", "raw", [file("a.mov")], true);
    await flush();
    expect(sent).toEqual(["small.mp4"]);
    expect(states()).toEqual(["done"]);
    expect(deps.forget).toHaveBeenCalledWith("j1", "raw", "10-a.mov");
  });

  it("sends the file as picked when original quality is chosen", async () => {
    const { queue, deps, sent } = setup();
    queue.add("j1", "edited", [file("a.mov")], false);
    await flush();
    expect(sent).toEqual(["a.mov"]);
    expect(deps.prepare).not.toHaveBeenCalled();
  });

  it("prepares without signal, waits, and sends once the signal is back", async () => {
    const { queue, sent, state, states } = setup();
    state.online = false;
    queue.add("j1", "raw", [file("a.mov")], true);
    await flush();
    expect(states()).toEqual(["offline"]);
    expect(sent).toEqual([]);
    state.online = true;
    queue.retryOffline();
    await flush();
    expect(states()).toEqual(["done"]);
  });

  it("waits for signal after a dropped connection but not after a refusal", async () => {
    const send = vi.fn().mockRejectedValueOnce(new TypeError("Connection dropped")).mockRejectedValueOnce(new Error("Not your job"));
    const { queue, states } = setup({ send });
    queue.add("j1", "raw", [file("a.mov"), file("b.mov", 11)], false);
    await flush();
    expect(states()).toEqual(["offline", "error"]);
  });

  it("asks before spending data on a video it cannot shrink", async () => {
    const { queue, sent, states } = setup({ prepare: async () => ({ result: "choose", reason: "hdr" }) });
    queue.add("j1", "raw", [file("a.mov")], true);
    await flush();
    expect(states()).toEqual(["choose"]);
    expect(sent).toEqual([]);
    queue.sendOriginal(queue.snapshot()[0].key);
    await flush();
    expect(sent).toEqual(["a.mov"]);
  });

  it("shrinks again after being stopped part way, without sending the original", async () => {
    const prepare = vi
      .fn<QueueDeps["prepare"]>()
      .mockResolvedValueOnce({ result: "choose", reason: "failed" })
      .mockResolvedValueOnce({ result: "shrunk", file: file("small.mp4", 2) });
    const { queue, sent, states } = setup({ prepare });
    queue.add("j1", "raw", [file("a.mov")], true);
    await flush();
    expect(states()).toEqual(["choose"]);
    queue.shrinkAgain(queue.snapshot()[0].key);
    await flush();
    expect(sent).toEqual(["small.mp4"]);
  });

  it("picks up copies left on the phone, once", async () => {
    const restore = vi.fn(async () => [{ jobId: "j1", kind: "raw" as const, source: "900-IMG.MOV", file: file("IMG-small-ab.mp4", 3) }]);
    const { queue, sent } = setup({ restore });
    await queue.restore();
    await queue.restore();
    await flush();
    expect(sent).toEqual(["IMG-small-ab.mp4"]);
    expect(queue.snapshot()[0]).toMatchObject({ name: "IMG.MOV", originalSize: 900 });
  });

  it("throws away what was half sent when a file is removed", async () => {
    const send = vi.fn(({ onStart }) => {
      onStart("u1");
      return new Promise<never>(() => {});
    });
    const { queue, deps } = setup({ send });
    queue.add("j1", "raw", [file("a.mov")], false);
    await queue.remove(queue.snapshot()[0].key);
    expect(queue.snapshot()).toEqual([]);
    expect(deps.discard).toHaveBeenCalledWith("u1");
  });
});

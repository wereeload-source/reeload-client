import { pageNumbers } from "./pages";

describe("pageNumbers", () => {
  it("lists every page when there are few", () => {
    expect(pageNumbers(1, 4)).toEqual([1, 2, 3, 4]);
    expect(pageNumbers(1, 1)).toEqual([1]);
  });
  it("marks the gaps around the current page", () => {
    expect(pageNumbers(1, 25)).toEqual([1, 2, "gap", 24, 25]);
    expect(pageNumbers(12, 25)).toEqual([1, 2, "gap", 11, 12, 13, "gap", 24, 25]);
    expect(pageNumbers(5, 25)).toEqual([1, 2, 3, 4, 5, 6, "gap", 24, 25]);
  });
});

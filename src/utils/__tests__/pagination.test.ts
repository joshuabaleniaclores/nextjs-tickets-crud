import { getPageNumbers } from "@/utils/pagination";

describe("getPageNumbers", () => {
  it("returns an empty array when there are no pages", () => {
    expect(getPageNumbers(1, 0)).toEqual([]);
  });

  it("returns every page when the total is small", () => {
    expect(getPageNumbers(1, 3)).toEqual([1, 2, 3]);
  });

  it("adds an ellipsis after page 1 when the current page is far from the start", () => {
    expect(getPageNumbers(10, 20)).toEqual([1, "ellipsis", 9, 10, 11, "ellipsis", 20]);
  });

  it("omits the leading ellipsis when near the start", () => {
    expect(getPageNumbers(2, 20)).toEqual([1, 2, 3, "ellipsis", 20]);
  });

  it("omits the trailing ellipsis when near the end", () => {
    expect(getPageNumbers(19, 20)).toEqual([1, "ellipsis", 18, 19, 20]);
  });
});

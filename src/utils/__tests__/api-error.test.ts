import { extractApiError } from "@/utils/api-error";

describe("extractApiError", () => {
  it("extracts the normalized shape from an axios error response", () => {
    const axiosError = {
      isAxiosError: true,
      response: {
        status: 400,
        data: { message: "Title is required", code: "VALIDATION_ERROR", statusCode: 400 },
      },
    };

    const result = extractApiError(axiosError);

    expect(result).toEqual({
      message: "Title is required",
      code: "VALIDATION_ERROR",
      statusCode: 400,
    });
  });

  it("falls back to a network error when there is no response", () => {
    const axiosError = { isAxiosError: true, response: undefined };

    const result = extractApiError(axiosError);

    expect(result.code).toBe("NETWORK_ERROR");
  });

  it("handles a plain Error instance", () => {
    const result = extractApiError(new Error("boom"));

    expect(result).toEqual({ message: "boom", code: "UNKNOWN_ERROR", statusCode: 500 });
  });

  it("handles a completely unknown thrown value", () => {
    const result = extractApiError("nope");

    expect(result).toEqual({
      message: "Something went wrong",
      code: "UNKNOWN_ERROR",
      statusCode: 500,
    });
  });
});

import axios from "axios";
import type { ApiError } from "@/types/api.types";

export function extractApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (data && typeof data === "object" && "message" in data) {
      const partial = data as Partial<ApiError>;
      return {
        message: String(partial.message ?? "Something went wrong"),
        code: String(partial.code ?? "UNKNOWN_ERROR"),
        statusCode: Number(partial.statusCode ?? error.response?.status ?? 500),
      };
    }

    return {
      message: "Network error. Please check your connection.",
      code: "NETWORK_ERROR",
      statusCode: error.response?.status ?? 0,
    };
  }

  if (error instanceof Error) {
    return { message: error.message, code: "UNKNOWN_ERROR", statusCode: 500 };
  }

  return { message: "Something went wrong", code: "UNKNOWN_ERROR", statusCode: 500 };
}

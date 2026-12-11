import "server-only";

import type { z } from "zod";

const API_URL = process.env.API_URL;
const TIMEOUT_MS = 8000;
const REVALIDATE_SECONDS = 300;

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Em desenvolvimento, sem cache: você vê na hora o que muda no Admin.
// Em produção, a página é guardada e renovada a cada REVALIDATE_SECONDS.
const cacheOptions: RequestInit =
  process.env.NODE_ENV === "development"
    ? { cache: "no-store" }
    : { next: { revalidate: REVALIDATE_SECONDS } };

export async function apiGet<T>(
  path: string,
  schema: z.ZodType<T>,
): Promise<T> {
  if (!API_URL) {
    throw new ApiError("A variável API_URL não está configurada.");
  }

  const response = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...cacheOptions,
  });

  if (!response.ok) {
    throw new ApiError(`A API respondeu ${response.status}.`, response.status);
  }

  const data: unknown = await response.json();
  return schema.parse(data);
}
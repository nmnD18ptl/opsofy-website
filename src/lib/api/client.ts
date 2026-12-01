/**
 * Minimal HTTP layer. All network calls go through here so the v1 form service
 * can later be swapped for our own Spring Boot API (CLAUDE.md §6) without touching components.
 */
export type ApiResult<T = unknown> = { ok: true; data: T } | { ok: false; error: string; status?: number };

const DEFAULT_TIMEOUT_MS = 15_000;

export async function postJson<T = unknown>(url: string, body: unknown, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<ApiResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = (await response.json().catch(() => null)) as T;
    if (!response.ok) return { ok: false, error: `Request failed (${response.status})`, status: response.status };
    return { ok: true, data };
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === "AbortError";
    return { ok: false, error: aborted ? "The request timed out" : "Network error" };
  } finally {
    clearTimeout(timer);
  }
}

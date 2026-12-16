import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

const PERMANENT_PATH_REDIRECTS: Record<string, string> = {
  "/appointment": "/booking",
  "/book": "/booking",
  "/doctors": "/doctor",
  "/doctors/dr-kamal-kishore": "/doctor",
  "/locations": "/lucknow",
  "/locations/jankipuram-lucknow": "/lucknow",
  "/patient-experiences": "/results",
  "/treatments/acupressure": "/treatments/acupressure-sujok-lucknow",
  "/treatments/sujok": "/treatments/acupressure-sujok-lucknow",
  "/treatments/hydrotherapy": "/treatments/hydrotherapy-mud-therapy",
  "/treatments/mud-therapy": "/treatments/hydrotherapy-mud-therapy",
  "/treatments/yoga-therapy": "/treatments/yoga-reiki-lucknow",
  "/treatments/reiki": "/treatments/reiki-healing-lucknow",
  "/treatments/reiki-master": "/treatments/reiki-healing-lucknow",
  "/reiki": "/treatments/reiki-healing-lucknow",
  "/reiki-lucknow": "/treatments/reiki-healing-lucknow",
  "/reiki-master-lucknow": "/treatments/reiki-healing-lucknow",
  "/wellness-programmes": "/treatments/naturopathy",
};

const NO_STORE_PATHS = new Set(["/booking", "/seo-monitor"]);

function getPermanentRedirectUrl(request: Request): string | null {
  const url = new URL(request.url);
  const xfHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim().toLowerCase();
  const host = (xfHost || url.host).toLowerCase();
  const xfProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  const proto = xfProto || url.protocol.replace(":", "");

  let targetHost = host;
  let targetProto = proto;
  let changed = false;

  if (host === "sanidhyanaturopathy.in") {
    targetHost = "www.sanidhyanaturopathy.in";
    targetProto = "https";
    changed = true;
  } else if (host === "www.sanidhyanaturopathy.in" && proto === "http") {
    targetProto = "https";
    changed = true;
  }

  let targetPath = url.pathname;
  if (targetPath.length > 1 && targetPath.endsWith("/")) {
    targetPath = targetPath.replace(/\/+$/, "") || "/";
    changed = true;
  }

  const mapped = PERMANENT_PATH_REDIRECTS[targetPath.toLowerCase()];
  if (mapped && mapped !== targetPath) {
    targetPath = mapped;
    changed = true;
  }

  return changed ? `${targetProto}://${targetHost}${targetPath}${url.search}` : null;
}

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

function withSecurityAndCacheHeaders(response: Response, request: Request): Response {
  const headers = new Headers(response.headers);
  if (!headers.has("X-Content-Type-Options")) {
    headers.set("X-Content-Type-Options", "nosniff");
  }
  if (!headers.has("Referrer-Policy")) {
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }
  if (!headers.has("X-Frame-Options")) {
    headers.set("X-Frame-Options", "SAMEORIGIN");
  }
  if (!headers.has("Permissions-Policy")) {
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(self)");
  }

  if (!headers.has("Cache-Control")) {
    const contentType = headers.get("content-type") ?? "";
    const pathname = new URL(request.url).pathname;
    if (
      (request.method === "GET" || request.method === "HEAD") &&
      response.status === 200 &&
      contentType.includes("text/html") &&
      !NO_STORE_PATHS.has(pathname)
    ) {
      headers.set("Cache-Control", "public, max-age=0, s-maxage=300, stale-while-revalidate=86400");
    } else if (request.method !== "GET" && request.method !== "HEAD") {
      headers.set("Cache-Control", "private, no-store");
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      if (request.method === "GET" || request.method === "HEAD") {
        const redirectTarget = getPermanentRedirectUrl(request);
        if (redirectTarget) {
          return withSecurityAndCacheHeaders(Response.redirect(redirectTarget, 301), request);
        }
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const safe = await normalizeCatastrophicSsrResponse(response);
      return withSecurityAndCacheHeaders(safe, request);
    } catch (error) {
      console.error(error);
      return withSecurityAndCacheHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        request,
      );
    }
  },
};

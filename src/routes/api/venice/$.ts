import { createFileRoute } from "@tanstack/react-router";

const ALLOWED = /^(models|image\/[a-z0-9-]+|video\/[a-z0-9-]+)$/;
const MAX_BYTES = 35 * 1024 * 1024;

function relay(request: Request) {
  const url = new URL(request.url);
  const marker = "/api/venice/";
  const index = url.pathname.indexOf(marker);
  const rest = index >= 0 ? url.pathname.slice(index + marker.length) : "";
  if (!ALLOWED.test(rest)) return new Response("Path not allowed", { status: 404 });
  if (request.method !== "GET" && request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }
  const authorization = request.headers.get("authorization") ?? "";
  if (!/^Bearer \S{12,}$/.test(authorization) || authorization.length > 500) {
    return new Response("Enter a Venice API key in the studio.", { status: 401 });
  }
  const target = new URL(`https://api.venice.ai/api/v1/${rest}`);
  target.search = url.search;
  const headers = new Headers();
  headers.set("authorization", authorization);
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const accept = request.headers.get("accept");
  if (accept) headers.set("accept", accept);
  return forward(request, target, headers);
}

async function forward(request: Request, target: URL, headers: Headers) {
  const body = request.method === "GET" ? undefined : await request.arrayBuffer();
  if (body && body.byteLength > MAX_BYTES) return new Response("Request is too large", { status: 413 });
  let upstream: Response;
  try {
    upstream = await fetch(target, { method: request.method, headers, body, redirect: "error" });
  } catch {
    return new Response("Venice could not be reached.", { status: 502 });
  }
  const out = new Headers();
  for (const name of ["content-type", "x-request-id", "x-venice-enhanced-prompt", "x-execution-duration"]) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

export const Route = createFileRoute("/api/venice/$")({
  server: {
    handlers: {
      GET: async ({ request }) => relay(request),
      POST: async ({ request }) => relay(request),
    },
  },
});

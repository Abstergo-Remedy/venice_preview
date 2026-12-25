import { createFileRoute } from "@tanstack/react-router";

function publicHttps(value: URL) {
  if (value.protocol !== "https:") return false;
  const host = value.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "0.0.0.0" ||
    host === "::1"
  ) {
    return false;
  }
  if (host.includes(":")) return false;
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!match) return true;
  const parts = match.slice(1).map(Number);
  if (parts.some((part) => part > 255)) return false;
  const [a, b] = parts;
  if (a === 10 || a === 127 || a === 0 || a >= 224) return false;
  if (a === 169 && b === 254) return false;
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && b === 168) return false;
  return true;
}
function shareTarget(request: Request) {
  const url = new URL(request.url);
  const marker = "/api/venice-share/";
  const index = url.pathname.indexOf(marker);
  const rest = index >= 0 ? url.pathname.slice(index + marker.length) : "";
  if (!rest || rest.includes("..") || rest.includes("@") || rest.includes("\\")) return null;
  const target = new URL(`https://private-share.venice.ai/${rest}`);
  target.search = url.search;
  return target;
}

async function relay(request: Request) {
  if (request.method !== "GET" && request.method !== "DELETE") {
    return new Response("Method not allowed", { status: 405 });
  }
  const target = shareTarget(request);
  if (!target) return new Response("Path not allowed", { status: 404 });
  let upstream: Response;
  try {
    upstream = await fetch(target, { method: request.method, redirect: "manual" });
  } catch {
    return new Response("Private media could not be reached.", { status: 502 });
  }
  if (upstream.status >= 300 && upstream.status < 400) {
    const location = upstream.headers.get("location");
    if (!location) return new Response(null, { status: upstream.status });
    let next: URL;
    try {
      next = new URL(location, target);
    } catch {
      return new Response("Redirect was rejected.", { status: 502 });
    }
    if (!publicHttps(next)) {
      return new Response("Redirect host was rejected.", { status: 502 });
    }
    try {
      upstream = await fetch(next, { method: "GET", redirect: "error" });
    } catch {
      return new Response("Private media redirect failed.", { status: 502 });
    }
  }
  const out = new Headers();
  const type = upstream.headers.get("content-type");
  if (type) out.set("content-type", type);
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

export const Route = createFileRoute("/api/venice-share/$")({
  server: {
    handlers: {
      GET: async ({ request }) => relay(request),
      DELETE: async ({ request }) => relay(request),
    },
  },
});

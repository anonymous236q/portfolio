import { Buffer } from "node:buffer";

const serverModule = await import(new URL("./server.js", import.meta.url));
const server = serverModule.default;

function createRequest(req: any) {
  const protocol = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host || "localhost";
  const url = new URL(req.url ?? "", `${protocol}://${host}`);
  const headers = new Headers();

  for (const [key, value] of Object.entries(req.headers || {})) {
    if (value == null) continue;
    if (Array.isArray(value)) {
      value.forEach((item) => headers.append(key, item));
    } else {
      headers.set(key, value);
    }
  }

  const body = ["GET", "HEAD"].includes(req.method ?? "GET") ? null : req;
  return new Request(url.toString(), {
    method: req.method,
    headers,
    body,
  });
}

export default async function handler(req: any, res: any) {
  const response = await server.fetch(createRequest(req), undefined, undefined);

  response.headers.forEach((value, key) => {
    if (res.getHeader(key) == null) {
      res.setHeader(key, value);
    }
  });

  res.status(response.status);
  const body = await response.arrayBuffer();
  res.end(Buffer.from(body));
}

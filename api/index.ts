import type { IncomingMessage, ServerResponse } from "node:http";

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
) {
  const { app } = await import("../server/src/index.js");
  return app(request, response);
}

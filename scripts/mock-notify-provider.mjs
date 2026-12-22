import { createServer } from "node:http";

const port = Number(process.env.MOCK_NOTIFY_PORT ?? "8787");
const records = [];
let emailStatus = 200;
let smsStatus = 201;

function readBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    request.on("data", (chunk) => chunks.push(chunk));
    request.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    request.on("error", reject);
  });
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://127.0.0.1:${port}`);

  if (request.method === "GET" && url.pathname === "/recorded") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ emailStatus, smsStatus, records }));
    return;
  }

  if (request.method === "POST" && url.pathname === "/reset") {
    records.length = 0;
    emailStatus = 200;
    smsStatus = 201;
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ ok: true }));
    return;
  }

  if (request.method === "POST" && url.pathname === "/fail") {
    emailStatus = 500;
    smsStatus = 500;
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ ok: true }));
    return;
  }

  if (request.method === "POST" && url.pathname === "/emails") {
    const body = await readBody(request);
    records.push({
      kind: "email",
      authorization: request.headers.authorization ?? "",
      idempotencyKey: request.headers["idempotency-key"] ?? "",
      body: JSON.parse(body),
    });
    response.writeHead(emailStatus, { "content-type": "application/json" });
    response.end(JSON.stringify(emailStatus === 200 ? { id: "mock-email" } : { message: "mock failure" }));
    return;
  }

  if (request.method === "POST" && url.pathname.endsWith("/Messages.json")) {
    const body = await readBody(request);
    records.push({
      kind: "sms",
      authorization: request.headers.authorization ?? "",
      path: url.pathname,
      body: Object.fromEntries(new URLSearchParams(body)),
    });
    response.writeHead(smsStatus, { "content-type": "application/json" });
    response.end(JSON.stringify(smsStatus < 300 ? { sid: "SMmock" } : { message: "mock failure" }));
    return;
  }

  response.writeHead(404, { "content-type": "application/json" });
  response.end(JSON.stringify({ ok: false }));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`mock notify provider on ${port}`);
});

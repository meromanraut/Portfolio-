import "./build.mjs";
import http from "node:http";
const { default: app } = await import("./dist/server/index.js");
http
  .createServer(async (req, res) => {
    const url = "http://" + req.headers.host + req.url;
    const r = await app.fetch(
      new Request(url, {
        method: req.method,
        headers: req.headers,
        ...(req.method === "POST" ? { body: req, duplex: "half" } : {}),
      }),
      process.env
    );
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
  })
  .listen(
    Number(
      process.env.PORT || process.argv[process.argv.indexOf("--port") + 1]
    ) || 3000,
    "0.0.0.0"
  );

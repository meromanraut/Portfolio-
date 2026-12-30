export default {
  async fetch(req, env) {
    let path = new URL(req.url).pathname;
    if (path === "/api/contact") return contact(req, env);
    if (path === "/") path = "/index.html";
    if (!files[path]) return new Response("Not found", { status: 404 });
    const type = {
      html: "text/html; charset=utf-8",
      js: "text/javascript",
      css: "text/css",
      woff2: "font/woff2",
      woff: "font/woff",
      jpg: "image/jpeg",
      webp: "image/webp",
      svg: "image/svg+xml",
      pdf: "application/pdf",
    }[path.split(".").pop()];
    return new Response(
      req.method === "HEAD"
        ? null
        : Uint8Array.from(atob(files[path]), (c) => c.charCodeAt(0)),
      {
        headers: {
          "content-type": type,
          "cache-control": "no-cache",
          "x-content-type-options": "nosniff",
          ...(type === "application/pdf"
            ? { "content-disposition": "inline" }
            : {}),
        },
      }
    );
  },
};

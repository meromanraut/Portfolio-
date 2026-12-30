import fs from "node:fs";
import { build } from "esbuild";
fs.rmSync("preview", { recursive: true, force: true });
fs.cpSync("public", "preview", { recursive: true });
await build({
  entryPoints: ["src/main.jsx"],
  external: ["/art.webp"],
  bundle: true,
  minify: true,
  outfile: "preview/main.js",
  loader: { ".woff2": "file", ".woff": "file" },
  define: { "process.env.NODE_ENV": '"production"' },
});
const files = {};
for (const key of fs.readdirSync("preview"))
  files["/" + key] = fs.readFileSync("preview/" + key).toString("base64");
fs.mkdirSync("dist/server", { recursive: true });
fs.writeFileSync(
  "dist/server/index.js",
  fs.readFileSync("src/contact.js", "utf8").replace("export async", "async") +
    "\nconst files=" +
    JSON.stringify(files) +
    ";\n" +
    fs.readFileSync("src/serve.js", "utf8")
);

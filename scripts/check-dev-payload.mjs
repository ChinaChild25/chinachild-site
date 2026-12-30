// Run against a freshly started dev server before browsing these routes.
// React's I/O trace only includes the snapshot on the first read.
import assert from "node:assert/strict";

const port = Number(process.env.PORT ?? 3000);
for (const route of ["/grammar", "/dictionary", "/grammar/tags/nouns"]) {
  const started = performance.now();
  const response = await fetch(`http://127.0.0.1:${port}${route}`, { redirect: "error" });
  assert.equal(response.status, 200, route);
  const html = await response.text();
  const bytes = Buffer.byteLength(html);
  console.log(route, bytes, "bytes", Math.round(performance.now() - started), "ms");
  assert.ok(html.includes("<h1"), `${route} did not render`);
  assert.ok(bytes < 2 * 1024 * 1024, `${route} exceeds the 2 MiB dev HTML budget`);
}

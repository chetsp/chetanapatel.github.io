const { writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { projects } = require("../src/data/portfolio.ts");

const site = "https://chetsp.github.io";
const routes = [
  "/",
  "/blogs/",
  ...projects.map(({ slug }) => `/work/${encodeURIComponent(slug)}/`),
];

for (const route of routes) {
  const destination = new URL(route, site).href;
  const file = join("out", route.slice(1), "index.html");

  writeFileSync(
    file,
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chetana Patel — Portfolio moved</title>
  <link rel="canonical" href="${destination}">
  <script>location.replace(${JSON.stringify(destination)} + location.search + location.hash);</script>
  <noscript><meta http-equiv="refresh" content="0; url=${destination}"></noscript>
</head>
<body>
  <main>
    <h1>Portfolio moved</h1>
    <p><a href="${destination}">Continue to Chetana Patel’s portfolio</a></p>
  </main>
</body>
</html>
`,
  );
}

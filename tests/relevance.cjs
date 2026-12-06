const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(
  /\/$/,
  "",
);
(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox"],
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
  });
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base);
  await page.waitForLoadState("networkidle");
  assert.equal(await page.locator("h1").innerText(), "Chetana Patel");
  assert.equal(
    await page.locator(".hero-intro").innerText(),
    "Software & Applied AI Engineer",
  );
  assert.match(
    await page.locator(".hero-description").innerText(),
    /financial infrastructure.*reliable AI agents/,
  );
  for (const theme of ["dark", "light"]) {
    if ((await page.locator("html").getAttribute("class")) !== theme)
      await page.getByRole("button", { name: "Toggle color theme" }).click();
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        `No overflow ${theme} ${width}`,
      );
    }
  }
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: new URL(base).origin,
  });
  await page.getByRole("button", { name: "Copy email address" }).click();
  await page
    .locator(".copy-status")
    .getByText("Copied!", { exact: true })
    .waitFor();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "patelkchetana@gmail.com",
  );
  const schema = JSON.parse(
    await page.locator('script[type="application/ld+json"]').textContent(),
  );
  assert.equal(schema["@context"], "https://schema.org");
  const person = schema["@graph"].find((i) => i["@type"] === "Person"),
    profile = schema["@graph"].find((i) => i["@type"] === "ProfilePage");
  assert.equal(profile.mainEntity["@id"], person["@id"]);
  assert(person.sameAs.includes("https://github.com/chetsp"));
  assert(person.sameAs.includes("https://www.linkedin.com/in/cschetanapatel/"));
  assert.equal(person.affiliation.name, "George Mason University");
  assert(
    person.hasOccupation.some((role) => role.description.includes("Tesla")),
  );
  assert(
    person.hasOccupation.some((role) =>
      role.description.includes("Bank of America"),
    ),
  );
  const llms = await page.request.get(base + "/llms.txt");
  assert.equal(llms.status(), 200);
  const text = await llms.text();
  for (const value of [
    "Chetana Patel",
    "Tesla",
    "Bank of America",
    "George Mason University",
    "55M+",
    "52%",
    "$800K",
    "RouteMind AI",
    "Gita Guru",
    "Survey Application Modernization",
    "patelkchetana@gmail.com",
  ])
    assert(text.includes(value), value);
  assert(
    text.includes(
      "https://chetsp.github.io/chetanapatel.github.io/work/routemind-ai/",
    ),
  );
  await page.goto(base + "/work/routemind-ai/");
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://chetsp.github.io/chetanapatel.github.io/work/routemind-ai/",
  );
  const nojs = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  const semantic = await nojs.newPage();
  await semantic.goto(base);
  assert.equal(await semantic.locator(".experience-card").count(), 4);
  assert.equal(await semantic.locator("#work .project-card").count(), 3);
  assert.equal(
    await semantic.locator("#skills .expertise-tools > li").count(),
    33,
  );
  for (const content of await semantic
    .locator(".experience-card,#work .project-card,.expertise-card")
    .all())
    assert(await content.isVisible(), "Content visible without hydration");
  assert((await semantic.locator(".experience-card ul li").count()) > 10);
  assert.deepEqual(errors, []);
  console.log(
    "PASS both themes, copy email, Person/ProfilePage JSON-LD, llms.txt, canonical URL, and initial semantic HTML without JavaScript",
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

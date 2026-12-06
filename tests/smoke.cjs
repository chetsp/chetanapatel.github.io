const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(
  /\/$/,
  "",
);
const staticSite = process.env.STATIC_SITE === "true";
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
    args: ["--no-sandbox"],
    headless: true,
  });
  const context = await browser.newContext({
    reducedMotion: "reduce",
    acceptDownloads: true,
  });
  const page = await context.newPage();
  const errors = [];
  const checkedLinks = new Set();
  async function checkInternalLinks() {
    const urls = await page
      .locator("a[href]")
      .evaluateAll((links) => links.map((link) => link.href));
    for (const href of urls) {
      const url = new URL(href);
      if (url.origin !== new URL(base).origin) continue;
      url.hash = "";
      if (checkedLinks.has(url.href)) continue;
      checkedLinks.add(url.href);
      const result = await page.request.get(url.href);
      assert.equal(result.status(), 200, `Internal link resolves: ${url.href}`);
    }
    const assets = await page
      .locator('script[src],link[rel="stylesheet"][href]')
      .evaluateAll((nodes) => nodes.map((node) => node.src || node.href));
    for (const href of assets) {
      if (checkedLinks.has(href)) continue;
      checkedLinks.add(href);
      assert.equal(
        (await page.request.get(href)).status(),
        200,
        `Asset resolves: ${href}`,
      );
    }
  }
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(base);
    await page.waitForLoadState("networkidle");
    assert(
      !(await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )),
      `No horizontal overflow at ${width}`,
    );
    assert.equal(await page.locator("#work .project-card").count(), 3);
    for (const el of await page.locator(".reveal").all())
      assert.equal(
        await el.evaluate((e) => getComputedStyle(e).opacity),
        "1",
        "Reduced-motion content is visible",
      );
    for (const link of await page.locator('a[href^="#"]').all()) {
      const hash = await link.getAttribute("href");
      if (hash.length > 1)
        assert.equal(await page.locator(hash).count(), 1, hash);
    }
    // Scroll through so reveal animations are included in full-page captures.
    for (const section of await page.locator("main section").all())
      await section.scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({
      path: `/tmp/chetana-${width}.png`,
      fullPage: true,
    });
    console.log(`PASS layout/anchors at ${width}px`);
  }
  await checkInternalLinks();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base);
  assert.equal(await page.locator(".tour-bar").count(), 0);
  await page
    .getByRole("button", { name: "Agents & MCP", exact: true })
    .last()
    .click();
  await page.waitForFunction(
    () => document.querySelectorAll("#work .project-card").length === 1,
  );
  assert.equal(await page.locator("#work .project-card").count(), 1);
  assert.match(
    await page.locator("#work .project-card").innerText(),
    /RouteMind/,
  );
  for (const [category, name] of [
    ["Applied AI", "Gita Guru"],
    ["Product Engineering", "Survey Application Modernization"],
  ]) {
    await page
      .locator(".filters")
      .getByRole("button", { name: category, exact: true })
      .click();
    await page.waitForFunction((name) => {
      const cards = document.querySelectorAll("#work .project-card");
      return cards.length === 1 && cards[0].textContent.includes(name);
    }, name);
  }
  await page.getByRole("button", { name: /All work/ }).click();
  assert.equal(await page.locator("#work .project-card").count(), 3);
  assert.equal(await page.getByRole("tablist").count(), 0);
  assert.equal(await page.locator(".experience-timeline article").count(), 4);
  for (const role of await page.locator(".experience-timeline article").all()) {
    assert(await role.isVisible(), "Every experience entry is expanded");
  }
  assert.match(
    await page.locator("#bank-of-america-senior").innerText(),
    /55M\+ daily calculations/,
  );
  assert.match(
    await page.locator("#bank-of-america-senior").innerText(),
    /52% higher task throughput/,
  );
  assert.match(
    await page.locator("#bank-of-america-senior").innerText(),
    /\$800K annual infrastructure savings/,
  );
  assert.equal(await page.locator("#skills .expertise-tools > li").count(), 33);
  assert.equal(await page.locator("#skills .expertise-context").count(), 33);
  assert.equal(
    await page
      .locator("#about,#assistant,.floating-guide,.metrics,.hiring-lenses")
      .count(),
    0,
  );
  assert.deepEqual(
    await page
      .locator("main > section")
      .evaluateAll((sections) => sections.map((section) => section.id)),
    ["home", "experience", "skills", "work", "contact"],
  );
  const journey = page.getByRole("group", { name: "Filter journey" });
  await journey.getByRole("button", { name: "Education", exact: true }).click();
  assert.equal(await page.locator("#journey-timeline article").count(), 1);
  assert.match(
    await page.locator("#journey-timeline").innerText(),
    /George Mason University/,
  );
  await journey
    .getByRole("button", { name: "Experience", exact: true })
    .click();
  assert.equal(await page.locator("#journey-timeline article").count(), 3);
  assert.equal(await page.locator("#george-mason").count(), 0);
  await journey.getByRole("button", { name: "All", exact: true }).click();
  assert.equal(await page.locator("#journey-timeline article").count(), 4);
  assert.match(
    await page.locator(".nav-clock").innerText(),
    /\d{1,2}:\d{2} (AM|PM) PT/,
  );
  const desktopNav = page.locator(".nav-links");
  assert.deepEqual(await desktopNav.getByRole("link").allTextContents(), [
    "Experience",
    "Skills",
    "Work",
    "Blogs",
    "Contact",
  ]);
  await desktopNav.getByRole("link", { name: "Blogs", exact: true }).click();
  await page.waitForURL(/\/blogs\/?$/);
  assert.equal(
    await page.getByRole("heading", { level: 1 }).innerText(),
    "Blogs",
  );
  assert(await page.getByText("Coming soon", { exact: true }).isVisible());
  await page.getByRole("link", { name: "Back to the portfolio" }).click();
  await page.waitForURL(
    (url) =>
      url.pathname.replace(/\/$/, "") ===
      new URL(base).pathname.replace(/\/$/, ""),
  );
  assert.equal(
    (await page.request.get(base + "/100-things-to-do/")).status(),
    404,
  );
  const resumePath =
    new URL(base).pathname.replace(/\/$/, "") + "/Chetana_Patel_Resume.pdf";
  const resumeLinks = page.locator(`a[href="${resumePath}"]`);
  assert.equal(await resumeLinks.count(), 4);
  for (const link of await resumeLinks.all())
    assert.equal(await link.getAttribute("download"), "");
  const downloadPromise = page.waitForEvent("download");
  await page.locator(".resume-button").click();
  assert.equal(
    (await downloadPromise).suggestedFilename(),
    "Chetana_Patel_Resume.pdf",
  );
  const pdf = await page.request.get(new URL(resumePath, base).href);
  assert.equal(pdf.status(), 200);
  assert.equal((await pdf.body()).subarray(0, 5).toString(), "%PDF-");
  const contact = page.locator("#contact");
  assert.equal(await contact.locator(".contact-card").count(), 3);
  const linkedin = "https://www.linkedin.com/in/cschetanapatel/";
  assert.equal(
    await contact
      .getByRole("link", { name: "LinkedIn Professional networking" })
      .getAttribute("href"),
    linkedin,
  );
  const callout = contact.locator(".contact-callout");
  assert.equal(
    await callout.locator("p").innerText(),
    "Every great system begins as an unseen idea brought to life through focused, selfless craft. Let’s build what’s next.",
  );
  assert.equal(
    await callout
      .getByRole("link", { name: "Start a Conversation" })
      .getAttribute("href"),
    "mailto:patelkchetana@gmail.com",
  );
  assert.equal(
    await callout
      .getByRole("link", { name: "Connect on LinkedIn" })
      .getAttribute("href"),
    linkedin,
  );
  for (const slug of ["routemind-ai", "gita-guru", "ai-modernization"]) {
    const r = await page.goto(base + "/work/" + slug);
    assert.equal(r.status(), 200);
    assert.equal(await page.locator("h1").count(), 1);
    await checkInternalLinks();
    console.log("PASS case study " + slug);
  }
  if (!staticSite) {
    const invalid = await page.request.post(base + "/api/chat", {
      data: { message: "" },
    });
    assert.equal(invalid.status(), 400);
    const long = await page.request.post(base + "/api/chat", {
      data: { message: "x".repeat(1001) },
    });
    assert.equal(long.status(), 400);
    const answer = await page.request.post(base + "/api/chat", {
      data: { message: "Explain RouteMind" },
    });
    const data = await answer.json();
    assert.ok(["local", "fallback", "gemini"].includes(data.mode));
    if (data.mode !== "gemini") assert.match(data.answer, /synthetic/);
  }
  const missing = await page.goto(base + "/work/unknown");
  assert.equal(missing.status(), 404);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.getByRole("button", { name: "Open navigation" }).click();
  const mobileNav = page.locator(".mobile-menu");
  await mobileNav.getByRole("link", { name: "Contact", exact: true }).click();
  assert.equal(await page.locator(".mobile-menu").count(), 0);
  await page.waitForURL((url) => url.hash === "#contact");
  await page.getByRole("button", { name: "Open navigation" }).click();
  assert.deepEqual(
    (await mobileNav.getByRole("link").allTextContents()).slice(2, 4),
    ["Work", "Blogs"],
  );
  await mobileNav.getByRole("link", { name: "Blogs", exact: true }).click();
  await page.waitForURL(/\/blogs\/?$/);
  assert(await page.getByText("Coming soon", { exact: true }).isVisible());
  assert.deepEqual(errors, []);
  console.log(
    `PASS ${checkedLinks.size} internal routes and assets resolved without errors`,
  );
  console.log(
    "PASS filters, expanded timeline, experience metrics, static skills, Blogs navigation, download, social URL, 404, mobile navigation, no JS errors",
  );
  console.log(
    staticSite
      ? "SKIPPED server API validation (static export)"
      : "PASS server API validation",
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

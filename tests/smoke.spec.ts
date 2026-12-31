import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Pragadeeswaran/i);
  await expect(page.locator("main")).toBeVisible();
});

test("resume page loads", async ({ page }) => {
  await page.goto("/resume");
  await expect(page).toHaveTitle(/R[eé]sum[eé]/i);
});

test("projects filtering shows empty state for unlikely query", async ({ page }) => {
  await page.goto("/");
  const input = page.getByPlaceholder("Filter projects...");
  await input.fill("this-query-should-not-match-anything-12345");
  await expect(page.getByText("No projects found.")).toBeVisible();
});

test("contact form shows validation error on incomplete submit", async ({ page }) => {
  await page.goto("/");
  const nameInput = page.getByLabel("Name");
  const emailInput = page.getByLabel("Email");
  const messageInput = page.getByLabel("Message");

  await nameInput.fill("Test User");
  await emailInput.fill("invalid-email");
  await messageInput.fill("Hello from Playwright test");

  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByText("Please fill all fields correctly.")).toBeVisible();
});

test("github og api responds for known repo", async ({ request }) => {
  const res = await request.get("/api/github-og?owner=Pragadees15&repo=personal-portfolio");
  expect(res.status()).toBeLessThan(500);
});

test("llms.txt is served for agents", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.ok()).toBeTruthy();
  expect(res.headers()["content-type"]).toMatch(/text\/plain/);
  const body = await res.text();
  expect(body).toMatch(/^# Pragadeeswaran K/m);
  expect(body).toContain("llms-full.txt");
  expect(body).toContain("/index.md");
});

test("llms-full.txt includes resume content", async ({ request }) => {
  const res = await request.get("/llms-full.txt");
  expect(res.ok()).toBeTruthy();
  const body = await res.text();
  expect(body).toContain("Embedded Firmware Engineer");
  expect(body).toContain("GPU-Accelerated Fake News Detection");
  expect(body).toContain("Heriot-Watt University");
});

test("revalidate api rejects missing secret", async ({ request }) => {
  const res = await request.post("/api/revalidate", {
    headers: { "content-type": "application/json" },
    data: { tag: "projects" },
  });
  expect(res.status()).toBe(401);
});

test("contact api rejects cross-origin requests", async ({ request }) => {
  const res = await request.post("/api/contact", {
    headers: {
      "content-type": "application/json",
      origin: "https://evil.example",
    },
    data: { name: "Test", email: "test@example.com", message: "Hello" },
  });
  expect(res.status()).toBe(403);
});

test("contact api honeypot succeeds without sending", async ({ request }) => {
  const res = await request.post("/api/contact", {
    headers: {
      "content-type": "application/json",
      origin: "http://127.0.0.1:3000",
    },
    data: { _honey: "bot" },
  });
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ success: true });
});

test("terminal api rejects requests without browser proof", async ({ request }) => {
  const res = await request.post("/api/terminal", {
    headers: { "content-type": "application/json" },
    data: { prompt: "hello" },
  });
  expect(res.status()).toBe(401);
});

test("resume markdown separates certifications from hackathons", async ({ request }) => {
  const res = await request.get("/resume.md");
  expect(res.ok()).toBeTruthy();
  const body = await res.text();
  expect(body).toContain("## Certifications (8)");
  expect(body).toContain("## Hackathons (3)");
});

test("portrait is served and allowed through the image optimizer", async ({ request }) => {
  const raw = await request.get("/portrait.jpg");
  expect(raw.ok()).toBeTruthy();
  expect(raw.headers()["content-type"]).toMatch(/image\/jpeg/);

  const optimized = await request.get("/_next/image?url=%2Fportrait.jpg&w=640&q=75");
  expect(optimized.status()).toBe(200);
  expect(optimized.headers()["content-type"]).toMatch(/image\/(jpeg|webp|avif)/);
});

test("web manifest icons resolve to real images", async ({ request }) => {
  const res = await request.get("/site.webmanifest");
  expect(res.ok()).toBeTruthy();
  const manifest = (await res.json()) as { icons?: Array<{ src: string; sizes: string; type: string }> };
  expect(manifest.icons?.length).toBeGreaterThan(0);
  for (const icon of manifest.icons ?? []) {
    expect(icon.src).not.toMatch(/\/avatar\b/);
    const iconRes = await request.get(icon.src);
    expect(iconRes.status(), icon.src).toBe(200);
    expect(iconRes.headers()["content-type"]).toContain(icon.type);
  }
});

test("privacy page documents data rights", async ({ request }) => {
  const res = await request.get("/privacy");
  expect(res.ok()).toBeTruthy();
  const body = await res.text();
  expect(body).toContain("Your rights");
  expect(body).toContain("Digital Personal Data Protection Act");
});


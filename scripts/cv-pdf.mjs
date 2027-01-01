import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = process.cwd();
const PORT = 4179;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SYSTEM_CHROME = "/usr/bin/google-chrome";

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Retry until ready
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function main() {
  const preview = spawn(
    "npx",
    ["vite", "preview", "--port", String(PORT), "--host", "127.0.0.1", "--strictPort"],
    { cwd: ROOT, stdio: "ignore" },
  );

  let browser;
  try {
    await waitForServer(`${BASE_URL}/cv`);

    const launchOptions = existsSync(SYSTEM_CHROME)
      ? { executablePath: SYSTEM_CHROME }
      : {};
    browser = await chromium.launch(launchOptions);
    const page = await browser.newPage({ viewport: { width: 1240, height: 1754 } });

    for (const lang of ["fr", "en"]) {
      const targetUrl = `${BASE_URL}/cv?lang=${lang}`;
      await page.goto(targetUrl, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      const outputPath = path.join(ROOT, "public", `cv-${lang}.pdf`);
      await page.pdf({
        path: outputPath,
        format: "A4",
        printBackground: true,
        margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
        preferCSSPageSize: true,
      });

      console.log(`Generated ${outputPath}`);
    }
  } finally {
    if (browser) await browser.close();
    preview.kill("SIGTERM");
  }
}

main().catch((error) => {
  console.error("Failed to generate CV PDFs:", error);
  process.exit(1);
});

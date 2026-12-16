import { chromium } from "playwright-core";
const ctx = await chromium.launchPersistentContext("/tmp/koc4-profile-" + Date.now(), { executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage(); await page.goto(process.argv[2]); await page.waitForTimeout(2500);
const cdp = await ctx.newCDPSession(page);
console.log(JSON.stringify(await cdp.send("Page.getInstallabilityErrors")));
await ctx.close();
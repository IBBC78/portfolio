// Render a static social preview using the site's own local fonts and line study.
import { chromium } from "playwright";
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(process.env.BASE_URL || "http://127.0.0.1:3178");
  await page.addStyleTag({
    content: `
    nav, .lead, .chapter, footer, .skip { display:none; }
    .hero { height:630px; align-content:center; padding:0; gap:24px; }
    .hero h1 { font-size:130px; }
    .hero .signal { grid-area:1/3/3/4; width:100%; align-self:center; }
    .hero .meta { grid-column:1/3; font-size:28px; }
    .meta a { text-decoration:none; }
  `,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "app/opengraph-image.png" });
} finally {
  await browser.close();
}

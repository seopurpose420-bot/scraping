import { chromium } from "playwright-chromium";

export default async function handler(req, res) {
  try {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: "URL is required" });

    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });

    let data = {};

    if (url.includes("amazon")) {
      data = await page.evaluate(() => ({
        site: "Amazon",
        title: document.querySelector("#productTitle")?.innerText.trim() || null,
        price: document.querySelector(".a-price .a-offscreen")?.innerText || null,
      }));
    }

    else if (url.includes("flipkart")) {
      data = await page.evaluate(() => ({
        site: "Flipkart",
        title: document.querySelector("span.B_NuCI")?.innerText || null,
        price: document.querySelector("._30jeq3._16Jk6d")?.innerText || null,
      }));
    }

    else if (url.includes("myntra")) {
      data = await page.evaluate(() => ({
        site: "Myntra",
        title: document.querySelector(".pdp-title")?.innerText || null,
        price: document.querySelector(".pdp-price")?.innerText || null,
      }));
    }

    else if (url.includes("ajio")) {
      data = await page.evaluate(() => ({
        site: "Ajio",
        title: document.querySelector(".prod-name")?.innerText || null,
        price: document.querySelector(".prod-sp")?.innerText || null,
      }));
    }

    else if (url.includes("nykaa")) {
      data = await page.evaluate(() => ({
        site: "Nykaa",
        title: document.querySelector("h1.css-1gc4x7i")?.innerText || null,
        price: document.querySelector(".css-1jczs19")?.innerText || null,
      }));
    }

    else {
      return res.status(400).json({ error: "Website not supported" });
    }

    await browser.close();
    return res.status(200).json(data);

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

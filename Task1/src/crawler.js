import axios from "axios";
import * as cheerio from "cheerio";
import { URL } from "url";

const MAX_PAGES = 15;
const PRIORITY = [
  "about", "company", "product", "solution",
  "industry", "pricing", "contact", "career"
];

export async function crawlSite(startUrl, metadata) {
  const visited = new Set();
  const pages = [];

  async function crawl(url) {
    if (visited.size >= MAX_PAGES || visited.has(url)) return;
    visited.add(url);
    metadata.pagesVisited.push(url);

    try {
      const res = await axios.get(url, { timeout: 8000 });
      const $ = cheerio.load(res.data);
      pages.push({ url, $ });

      $("a[href]").each((_, el) => {
        const href = $(el).attr("href");
        if (!href) return;

        try {
          const fullUrl = new URL(href, startUrl).href;
          if (
            fullUrl.startsWith(startUrl) &&
            PRIORITY.some(p => fullUrl.toLowerCase().includes(p))
          ) {
            crawl(fullUrl);
          }
        } catch {}
      });
    } catch (err) {
      metadata.errors.push({ url, error: err.message });
    }
  }

  await crawl(startUrl);
  return pages;
}

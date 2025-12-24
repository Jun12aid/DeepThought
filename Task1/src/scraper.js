import dayjs from "dayjs";
import { crawlSite } from "./crawler.js";
import { extractCompanyInfo } from "./extractors.js";

export async function runScraper(startUrl) {
  const metadata = {
    timestamp: dayjs().toISOString(),
    pagesVisited: [],
    errors: [],
    notes: []
  };

  const pages = await crawlSite(startUrl, metadata);

  if (pages.length === 0) {
    metadata.notes.push("Site may be JS-heavy or unreachable.");
  }

  const companyInfo = extractCompanyInfo(pages, startUrl);

  return {
    identity: companyInfo.identity,
    businessSummary: companyInfo.businessSummary,
    evidence: companyInfo.evidence,
    contact: companyInfo.contact,
    hiring: companyInfo.hiring,
    metadata
  };
}

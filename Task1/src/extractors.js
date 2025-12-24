import { extractEmails, extractPhones, extractSocialLinks } from "./utils.js";

export function extractCompanyInfo(pages, baseUrl) {
    const homepage = pages[0]?.$;

    const identity = {
        companyName:
            homepage?.('meta[property="og:site_name"]').attr("content") ||
            homepage?.("title").text()?.split("|")[0] ||
            null
        ,
        website: baseUrl,
        tagline:
            homepage?.('meta[name="description"]').attr("content") ||
            homepage?.("h1").first().text() ||
            null
    };

    const allText = pages
        .map(p => p.$("body").text())
        .join(" ")
        .replace(/\s+/g, " ");

    const businessSummary = {
        whatTheyDo: summarizeText(allText),
        primaryOfferings: extractList(pages, ["product", "solution"]),
        targetCustomers: extractKeywords(allText)
    };

    const evidence = {
        pagesDetected: pages.map(p => p.url),
        signals: detectSignals(allText),
        socialLinks: extractSocialLinks(pages)
    };

    const contact = {
        emails: extractEmails(allText),
        phones: extractPhones(allText),
        address: extractAddress(allText),
        contactPage: pages.find(p => p.url.includes("contact"))?.url || null
    };

    const hiring = {
        careersPage: pages.find(p => p.url.includes("career"))?.url || null
    };

    return { identity, businessSummary, evidence, contact, hiring };
}

/* ---------- Helpers ---------- */

function summarizeText(text) {
    const clean = text
        .replace(/(Features|Templates|Explore|Get started)/gi, "")
        .replace(/\s+/g, " ")
        .trim();

    return clean.length > 300
        ? clean.slice(0, 300) + "..."
        : clean;
}


function extractList(pages, keywords) {
    const items = new Set();
    pages.forEach(p => {
        if (keywords.some(k => p.url.includes(k))) {
            p.$("li,h2,h3").each((_, el) => {
                const text = p.$(el).text().trim();
                if (text.length > 3 && text.length < 60) {
                    items.add(text);
                }
            });
        }
    });
    return [...items].slice(0, 10);
}

function extractKeywords(text) {
    const targets = ["startup", "enterprise", "business", "developer", "team"];
    return targets.filter(k => text.toLowerCase().includes(k));
}

function detectSignals(text) {
    const signals = [];
    if (/trusted by|customers|clients/i.test(text)) signals.push("Customer mentions");
    if (/case study|testimonial/i.test(text)) signals.push("Case studies");
    if (/award|certified|iso/i.test(text)) signals.push("Certifications/Awards");
    return signals;
}

function extractAddress(text) {
    const match = text.match(
        /\b[A-Z][a-z]+,\s?(India|USA|United States|UK|Canada)\b/
    );
    return match ? match[0] : null;
}

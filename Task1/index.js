import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { runScraper } from "./src/scraper.js";

const url = process.argv[2];

if (!url) {
  console.error("❌ Usage: node index.js <website_url>");
  process.exit(1);
}

// Needed for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputDir = path.join(__dirname, "output");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

function getFileName(url) {
  return url
    .replace("https://", "")
    .replace("http://", "")
    .replace("www.", "")
    .split("/")[0];
}

(async () => {
  const result = await runScraper(url);

  const fileName = `${getFileName(url)}.json`;
  const filePath = path.join(outputDir, fileName);

  fs.writeFileSync(filePath, JSON.stringify(result, null, 2));

  console.log(`✅ Output saved to output/${fileName}\n`);
  console.log(JSON.stringify(result, null, 2));
})();

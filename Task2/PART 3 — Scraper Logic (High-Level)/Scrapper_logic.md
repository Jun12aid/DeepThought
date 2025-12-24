# 🚀 PART 3 — High-Level Scraper Logic for Probiotics Company Identification

## 🎯 Goal
Build a scraper that can classify companies into:

- 🟢 **Probiotics-focused**
- 🟡 **Probiotics-adjacent**
- 🔴 **Not relevant**

Based on **website signals** that show real involvement in probiotics.

---

## 🖥️ A. Pages to Target

Ensure the scraper extracts content from these key pages:

1. **Homepage**
   - Quick indicator of core business focus
2. **Products / Portfolio**
   - Main source of product evidence
3. **R&D / Science / Technology**
   - Research depth, proprietary strains
4. **Applications / Health Claims**
   - Functional claims and targeted benefits
5. **About / Company / Mission**
   - Strategic focus on probiotics
6. **Certifications / Quality / Compliance**
   - Regulatory legitimacy (GMP, FSSAI, EFSA, etc.)
7. **Blogs / Publications / News**
   - Supporting content about probiotics

---

## 🔍 B. Signals to Extract

📌 Keyword Signals

Key keyword groups used to detect probiotic-focused companies:

🧪 Probiotic core terms: probiotic, probiotics, fermented milk, live cultures
🧬 Strain indicators: Lactobacillus, Bifidobacterium, Shirota strain, CFU counts
💊 Health benefits: gut health, digestion, immune support, intestinal microbiota
🔬 Scientific terms: clinical study, research, trial, R&D
🛡️ Regulatory & quality: GMP, ISO, Food with Functional Claims, EFSA, FSSAI

Example:
Yakult products mention L. casei Shirota, live probiotics supporting gut health and immunity.

---

## 📊 C. Scoring & Classification Logic

Assign scores based on strength of evidence:

|                  Signal Type              | Points |
|-------------------------------------------|--------|
| **Probiotic product presence**            |   +3   |
| Strain-level detail (e.g., Shirota)       |   +2   |
| Clinical / scientific evidence            |   +2   |
| R&D or “science” pages                    |   +2   |
| Functional health benefits (gut, immunity)|   +1   |
| Regulatory quality claims                 |   +2   |
| One-off vague mention                     |   –1   |
| No evidence at all                        |   –2   |

---

### 🧠 Classification Rules

- **🟢 Probiotics-Focused**
  - Score **≥ 8**
  - Clear product portfolio + strain + science + health benefit evidence
- **🟡 Probiotics-Adjacent**
  - Score **4–7**
  - Weak products or non-core probiotic use (e.g., incidental mentions)
- **🔴 Not Relevant**
  - Score **≤ 3**
  - Little to no convincing probiotic presence

---

## 💡 Example: Yakult Scoring (Illustrative)

|          Signal          |     Yakult Evidence   | Points |
|--------------------------|-----------------      |--------|
| Probiotic products       | Live probiotic drinks |   +3   |
| Strains & CFU            | Shirota strain        |   +2   |
| Functional benefits      | Gut & immunity focus  |   +1   |
| Science / research       | History & studies     |   +2   |
| Regulatory claims        | Functional food claims|   +1   |
| **Total** | *Strong evidence* | **+9 => 🟢 Probiotics-Focused** |

---

## 🔎 D. Scraper Implementation Notes (High-Level)

**1. Crawl & Parse HTML**
- Use a site crawler (e.g., Scrapy, BeautifulSoup)
- Capture page text, headings, metadata

**2. Keyword Extraction**
- Use regex or NLP to find signal keywords
- Track count and context (titles count more)

**3. Entity Recognition**
- Identify scientific terms and CFU counts
- Tag gene/strain names (e.g., Lactobacillus casei)

**4. Scoring**
- Maintain a score per domain/page
- Aggregate across all pages for classification

**5. Output**
- Export results as CSV / JSON
- Provide:
  - Company name
  - Score
  - Classification (🟢/🟡/🔴)
  - Top evidence snippets

---

## 🧪 Evaluation Tips

✔ Prioritize **Products** & **About Us** pages  
✔ Extract **strain names + CFU values** for strong signals  
✔ Look for **research terms** (clinical, R&D, journal, study)  
✔ Capture **functional claims in context**  
✔ Normalize duplicate signals across pages

---

## 🏁 Summary

A successful scraper should:

✅ Target structured pages (products, science, certifications)  
✅ Extract biologically meaningful keywords (strains, CFU, clinical terms)  
✅ Score signals systematically to classify companies  
✅ Differentiate between *core* probiotic firms and peripheral mentions

---

*End of Part 3 — High-Level Scraper Logic*

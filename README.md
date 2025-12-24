# 🧪 Assessment Submission — Task 1 & Task 2

## 🕸️ TASK 1 — Web Scraping

**Objective:**  
Extract structured information from given company websites.

**What was done:**  
- Scraped **two provided websites**
- Parsed key business information from HTML
- Stored extracted data in structured **JSON outputs**
- Handled missing or inconsistent webpage data

**Outcome:**  
Reusable scraping logic that converts raw websites into structured data.

---

## 🧬 TASK 2 — Company Profiling (Yakult)

**Objective:**  
Identify and evaluate a company’s involvement in probiotics and explain how it can be detected automatically.

### PART 1 — Probiotics Identification Framework
Defined clear website signals to assess probiotic involvement:
- Probiotic product presence  
- Scientific / R&D orientation  
- Regulatory & quality indicators  
- Application areas (gut health, immunity)  
- Commercial intent vs casual mentions  

---

### PART 2 — Company Profile: Yakult
- Yakult’s core products are **probiotic fermented drinks**
- Uses a **proprietary probiotic strain (Shirota strain)**
- Strong focus on **gut health and immunity**
- Backed by long-term research and global commercialization  

**Final Classification:** 🟢 **Probiotics-Focused**

---

### PART 3 — High-Level Scraper Logic (Text-Based)
- Target pages: Homepage, Products, R&D, About, Certifications  
- Extract signals: *probiotic, strain names, CFU, gut health, research terms*  
- Apply simple scoring to classify companies as:
  - Probiotics-Focused
  - Probiotics-Adjacent
  - Not Relevant

---

*End of Submission*

# Ixigo Bus Automation Framework using Playwright

## Overview
This project is an end-to-end test automation framework built using **Playwright** and **JavaScript** for automating the bus booking module of **Ixigo**.

The framework is designed using **Page Object Model (POM)** with reusable utilities, externalized test data, and modular test design to improve maintainability, scalability, and readability.

---

## Project Highlights

✅ End-to-end automation of Ixigo Bus module  
✅ Page Object Model (POM) design  
✅ Reusable utility classes  
✅ Externalized test data using JSON  
✅ Cross-browser execution  
✅ Modular and maintainable framework design  
✅ Negative and positive test scenarios  

---

## Tech Stack

- **Language:** JavaScript  
- **Automation Tool:** Playwright  
- **Design Pattern:** Page Object Model (POM)  
- **Test Data:** JSON  
- **Version Control:** Git / GitHub  

---

## Project Structure

```text
Playwright/
│
├── BrowserUtils.js
├── loginPage.js
├── inputReader.js
├── inputReader.json
├── playwright.config.js
│
├── busSearchLocators.js
├── busSearchPage.js
├── busSearchBlankPage.js
├── busSearchInvalidPage.js
│
├── busFilterByTypePage.js
├── busFilterClearAllPage.js
├── busPartnerFilterPage.js
├── busSortByPricePage.js
│
├── busModule.spec.js
└── busModuleCross.spec.js

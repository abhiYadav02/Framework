# 🚚 TMS Service Factor – Automation Framework

## 📌 Overview
This repository contains the **TMS (Transportation Management System) – Service Factor**
test automation framework built using **Playwright with TypeScript**.

The framework is designed with **scalability, stability, and maintainability** in mind,
following industry best practices such as:
- Page Object Model (POM)
- Centralized configuration management
- Environment-based execution
- Parallel-safe shared utilities
- Rich reporting with Allure

---

## 🛠 Technology Stack
- **Playwright Test Runner**
- **TypeScript**
- **Node.js (v18+)**
- **Allure Reporting**
- **dotenv (Environment Management)**
- **Git**

---

## 📂 Project Structure

TMS_SERVICE_FACTOR/
├── README.md
├── playwright.config.ts # Playwright configuration
├── package.json
├── tsconfig.json
├── allure-results/ # Allure raw results
├── allure-report/ # Generated Allure report
├── test-results/ # Playwright test artifacts
├── logs/ # Execution logs
├── tests/ # Test specs
└── src/
├── config/ # Environment & framework configs
│ ├── env/ # dev.env, stage.env, etc.
│ ├── browser-config.ts
│ ├── timeouts-config.ts
│ ├── config.ts # Env loader & validator
│ ├── global-config.ts # Global setup
│ └── allure-report-config.ts
├── pages/
│ ├── locators/ # Page locators
│ └── actions/ # Page actions (business logic)
├── fixtures/ # Playwright fixtures
└── utils/
  └── WebActionUtil.ts # Shared UI actions (Singleton)

  
---

## 🚀 Getting Started

### ✅ Prerequisites
Ensure the following are installed:

- **Node.js v18 or higher**
- **npm**
- **Git**
- **VS Code** (recommended)
- **Allure Commandline** (optional, for report viewing)

---

## 📦 Installation

```bash
git clone https://github.com/Team-Management-Systems/sf-automation.git
cd TMS_SERVICE_FACTOR
npm install
npx playwright install

🌍 Environment Configuration

Environment files are located under:

src/config/env/


Example: dev.env

BASE_URL=https://dev.example.com
BROWSERS=chromium
HEADLESS=true

Supported environments

dev

stage

prod (if configured)

By default, the framework runs with:

ENV=dev

▶️ Running Tests
Run all tests
npx playwright test

Run in headed mode
npx playwright test --headed

Run a specific test
npx playwright test tests/regression/login/login.spec.ts

Run with specific browsers
BROWSERS=chromium,firefox npx playwright test

🧪 Framework Design Highlights
✔ Page Object Model (POM)

Locators: Element definitions only

Actions: Business workflows

Clean separation of concerns

✔ WebActionUtil (Shared Utility)

Singleton-based shared UI actions

Initialized once per test via fixture

Parallel-safe with fail-fast validation

✔ Fixtures

Centralized lifecycle management

Page initialization handled in one place

Clean dependency injection into tests

✔ Configuration Layer

Single source of truth for env variables

Safe loading order

Typed browser & timeout configs

📊 Reporting (Allure)
Generate and open report
allure generate allure-results --clean -o allure-report
allure open allure-report


Allure automatically captures:

Test steps

Screenshots on failure

Environment metadata

🤝 Contribution Guidelines

Create a feature branch

Follow existing coding standards

Write clean, readable commits

Raise a Pull Request for review

📜 License

Internal / Company Use Only

👤 Author

TMS Automation Team
Shrikant Khairnar
Test Analyst
📧 shrikanth.hk@inapp.com
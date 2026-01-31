# 🚚 TMS Service Factor Automation Framework

## 📌 Overview
This repository contains the **TMS (Transportation Management System) – Service Factor** test automation framework built using **Playwright with TypeScript**.  
The framework is designed to support reliable end-to-end UI automation with a clean, scalable, and maintainable structure.

---

## 🛠 Technology Stack
- Playwright Test Runner
- TypeScript
- Node.js
- Allure Reporting
- Dotenv (Environment Configuration)
- Git

---

## 📂 Project Structure

```
TMS_SERVICE_FACTOR/
├── README.md
├── dist/                 # Compiled TypeScript files
├── logs/                 # Execution logs
├── reports/              # Test execution reports
├── allure-report/        # Generated Allure reports
├── allure-results/       # Allure results directory
├── node_modules/         # Node.js dependencies
├── package.json          # npm package configuration
├── playwright.config.ts  # Playwright configuration file
├── tsconfig.json         # TypeScript configuration file
├── test-results/         # Test results and logs
├── scripts/              # Scripts for report generation and other tasks
├── factory/              # Factory files for test data and objects
├── tests/                # Test scenarios
├── .gitignore            # Git ignore file
└── src/
    ├── config/        # Environment and configuration files
    ├── pages/         # Page Object Model (POM)
    ├── tests/         # Test scenarios
    └── utils/         # Reusable utilities and helpers
```

---

## 🚀 Getting Started

### ✅ Prerequisites

Ensure the following are installed before setting up the framework:

- **Node.js (v18 or higher)**
- **npm (comes with Node.js)**
- **Playwright Test Runner**
- **TypeScript**
- **Git**
- **VS Code (recommended)**
- **Allure Commandline (optional)**
- Supported OS: Windows, macOS, Linux

---

## 📦 Installation

```bash
git clone https://github.com/Team-Management-Systems/sf-automation.git
cd TMS_SERVICE_FACTOR
npm install
npx playwright install
```

---

## ▶️ Running Tests

```bash
npx playwright test
npx playwright test --headed
npx playwright test tests/regression/example.spec.ts
```

---

## 🌍 Environment Configuration

- Environment files are located under `src/config/`
- `.env` files are managed using `dotenv`

---

## 📊 Reporting (Allure)

```bash
npm run report
allure generate ./allure-results --clean -o ./allure-report
allure open ./allure-report
```

---

## 🧪 Framework Features

- Page Object Model (POM)
- Cross-browser execution
- Environment-based execution
- Reusable utilities
- Allure reporting support

---

## 🤝 Contributing

1. Create a feature branch
2. Commit changes with meaningful messages
3. Push changes and raise a Pull Request

---

## 📜 License
Internal / Company Use Only

---

## ⭐ Author
TMS Automation Team
Shrikant Khairnar
Test Analyst
shrikanth.hk@inapp.com

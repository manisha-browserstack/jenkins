# Jenkins BrowserStack Amazon Test Project

## 🧩 Overview
This project demonstrates how to run a WebdriverIO test that navigates to the Amazon login page,
using Jenkins (Freestyle & Pipeline) and BrowserStack integration.

---

## ⚙️ Setup Instructions

### 1️⃣ Clone or unzip the project
```bash
unzip jenkins-browserstack-amazon.zip
cd jenkins-browserstack-amazon
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Run test locally (without BrowserStack)
```bash
npm run test:local
```

### 4️⃣ Run test on BrowserStack
Set environment variables:
```bash
export BROWSERSTACK_USERNAME=your_username
export BROWSERSTACK_ACCESS_KEY=your_access_key
npm run test:bstack
```

---

## 🧰 Jenkins Freestyle Job Setup

1. Create a **Freestyle project** in Jenkins.
2. In "Source Code Management", connect this repository or upload files.
3. In "Build Environment", add environment variables:
   - `BROWSERSTACK_USERNAME`
   - `BROWSERSTACK_ACCESS_KEY`
4. In "Build Steps", add:
   ```bash
   npm install
   npx wdio conf/wdio.browserstack.conf.js
   ```

---


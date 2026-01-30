const fs = require('fs');
const path = require('path');

// Source logo (repo)
const logoSrc = path.join(process.cwd(), 'assets', 'logo.png');

// Destination (allure report)
const logoDest = path.join(process.cwd(), 'allure-report', 'logo.png');

// Copy logo
fs.copyFileSync(logoSrc, logoDest);

console.log('Logo copied to Allure Report');

// Inject logo in HTML
const indexFile = path.join(process.cwd(), 'allure-report', 'index.html');

let html = fs.readFileSync(indexFile, 'utf8');

const logoHTML = `
<div style="
  display:flex;
  align-items:center;
  justify-content:center;
  position:relative;
  padding:8px 10px;
  border-bottom:1px solid #444;
  min-height:60px;
">
  <!-- Logo Left -->
  <a href="https://inapp.com/" target="_blank"
     style="
       position:absolute;
       left:10px;
       top:50%;
       transform:translateY(-50%);
       display:flex;
       align-items:center;
     ">
    <img
      src="https://inapp.com/wp-content/uploads/2021/08/InApp@25-Logo.svg"
      alt="InApp Logo"
      style="height:40px; width:auto; display:block;"
    />
  </a>
  <!-- Center Title -->
  <h3 style="
    margin:0;
    font-size:18px;
    text-align:center;
  ">
    TMS Automation Report
  </h3>
</div>
`;

html = html.replace('<body>', `<body>${logoHTML}`);

fs.writeFileSync(indexFile, html);

console.log('Logo injected into report UI');

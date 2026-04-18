/**
 * Kills any process already listening on port 9323 (the Playwright show-report
 * default), then opens the most recently generated HTML report automatically.
 * Run via:  npm run show-report
 */
const { execSync, spawnSync } = require('child_process');
const fs   = require('fs');
const path = require('path');

// Kill whatever is currently holding port 9323
try {
  const netstat = execSync('netstat -ano', { encoding: 'utf8' });
  for (const line of netstat.split('\n')) {
    if (line.includes(':9323') && line.includes('LISTENING')) {
      const pid = line.trim().split(/\s+/).pop();
      if (pid && !isNaN(Number(pid))) {
        try {
          execSync(`taskkill /PID ${pid} /F`, { stdio: 'ignore' });
          console.log(`Freed port 9323 (killed PID ${pid})`);
        } catch (_) {}
      }
    }
  }
} catch (_) {}

// Find the most recently modified report folder
const reportsRoot = path.join(process.cwd(), 'report');
if (!fs.existsSync(reportsRoot)) {
  console.error('No report/ directory found. Run a test first.');
  process.exit(1);
}

const latest = fs
  .readdirSync(reportsRoot)
  .map(f => path.join(reportsRoot, f))
  .filter(f => fs.statSync(f).isDirectory())
  .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];

if (!latest) {
  console.error('No report folders found inside report/.');
  process.exit(1);
}

console.log(`Opening: ${path.basename(latest)}`);
spawnSync('npx', ['playwright', 'show-report', latest], {
  stdio: 'inherit',
  shell: true,
});

/**
 * Runs a Playwright test spec and always updates the HTML report banner
 * afterwards — even when tests fail (unlike && which short-circuits on failure).
 *
 * Usage: cross-env ENV=stage node scripts/run-and-report.js <spec-path>
 */
const { spawnSync } = require('child_process');

const specPath = process.argv[2];
if (!specPath) {
  console.error('Usage: node scripts/run-and-report.js <spec-path>');
  process.exit(1);
}

const testResult = spawnSync(
  'npx', ['playwright', 'test', specPath],
  { stdio: 'inherit', shell: true, env: process.env }
);

// Always inject the environment banner — regardless of test outcome
spawnSync(
  'npx', ['ts-node', 'scripts/update-html-report.ts'],
  { stdio: 'inherit', shell: true, env: process.env }
);

// Preserve the original exit code so CI correctly marks a run as failed
process.exit(testResult.status ?? 1);

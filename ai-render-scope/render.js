// Checks the scope a planning agent wrote, for ai-render-scope. Inputs come in as INPUT_*
// variables, outputs go to GITHUB_OUTPUT. A scope it cannot use reads as a task that fits one
// repository, so the planning goes on as it would without one.
import fs from 'node:fs';
import path from 'node:path';
import { clickUpScope, normaliseScope } from '../src/ai-scope.js';

const env = process.env;
const out = path.join(env.RUNNER_TEMP, 'ai-render-scope');
fs.mkdirSync(out, { recursive: true });
const outputs = { single: 'true', parts: '0', json_file: '', clickup_file: '' };

let raw = null;
try {
    raw = JSON.parse(fs.readFileSync(env.INPUT_SCOPE_FILE, 'utf8'));
} catch {
    console.log(`::warning title=No scope::${env.INPUT_SCOPE_FILE} is missing or not JSON, so the task is planned as one repository`);
}

if (raw) {
    const { scope, problems } = normaliseScope(raw, env.INPUT_REPOSITORY);
    problems.forEach((problem) => console.log(`::warning title=Scope problem::${problem}`));
    if (!scope) {
        console.log('::warning title=Scope not used::The task is planned as one repository');
    } else if (!scope.single) {
        const jsonFile = path.join(out, 'scope.json');
        fs.writeFileSync(jsonFile, JSON.stringify(scope, null, 2) + '\n');
        const clickUpFile = path.join(out, 'clickup.json');
        fs.writeFileSync(clickUpFile, JSON.stringify(clickUpScope(scope)));
        Object.assign(outputs, { single: 'false', parts: String(scope.parts.length), json_file: jsonFile, clickup_file: clickUpFile });
    }
}

fs.appendFileSync(env.GITHUB_OUTPUT, Object.entries(outputs).map(([key, value]) => `${key}=${value}\n`).join(''));

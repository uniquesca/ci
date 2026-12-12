import test from 'node:test';
import assert from 'node:assert/strict';
import {
    NOTES_END,
    NOTES_START,
    compareVersions,
    createTracker,
    issueBody,
    normaliseConfig,
    parseCommand,
    parseIssueMeta,
    runResult,
    uncheckedItems,
} from '../src/release-tracker.js';

const phases = [
    { id: 'release', title: 'Release checks', checks: [{ name: 'QA', workflow: 'qa.yml', branch: '{branch}' }] },
    { id: 'post-release', title: 'Publication', checks: [{ name: 'GitHub release', githubRelease: true }] },
];
const meta = { type: 'release', version: '1.2.0', branch: 'release/1.2.0' };

test('normaliseConfig fills the defaults and needs both phases', () => {
    const config = normaliseConfig({ phases });
    assert.equal(config.mainBranch, 'main');
    assert.equal(config.versionCommand, false);
    assert.throws(() => normaliseConfig({ phases: [phases[0]] }), /post-release/);
    assert.throws(() => normaliseConfig({ phases: [{ ...phases[0], checks: [{ name: 'x' }] }, phases[1]] }), /needs a name/);
});

test('parseCommand reads the first line only, and only known commands', () => {
    assert.deepEqual(parseCommand('/release'), { name: 'release', argument: '' });
    assert.deepEqual(parseCommand('/version 2.0.0\nbecause'), { name: 'version', argument: '2.0.0' });
    assert.equal(parseCommand('/ai-do'), null);
    assert.equal(parseCommand('please /release'), null);
    assert.equal(parseCommand('/release now please'), null);
});

test('compareVersions compares numerically', () => {
    assert.ok(compareVersions('1.10.0', '1.9.9') > 0);
    assert.equal(compareVersions('1.2.3', '1.2.3'), 0);
});

test('issueBody holds the marker, and the checklist and notes only when configured', () => {
    const plain = issueBody(meta, normaliseConfig({ phases }));
    assert.deepEqual(parseIssueMeta(plain), meta);
    assert.ok(!plain.includes('/version'));
    assert.ok(!plain.includes(NOTES_START));
    assert.equal(uncheckedItems(plain), null);

    const full = issueBody(meta, normaliseConfig({
        phases,
        mainBranch: 'master',
        versionCommand: true,
        releaseNotes: true,
        checklist: { owner: 'qa-person', items: ['Tested', 'Announced'] },
    }));
    assert.ok(full.includes('`/version 1.2.3`'));
    assert.ok(full.includes('(@qa-person)'));
    assert.ok(full.includes('`master`'));
    assert.deepEqual(uncheckedItems(full), ['Tested', 'Announced']);
});

test('uncheckedItems ignores boxes in the release notes', () => {
    const body = `- [x] Done\n- [ ] Open\n${NOTES_START}\n- [ ] from a commit\n${NOTES_END}`;
    assert.deepEqual(uncheckedItems(body), ['Open']);
});

test('runResult maps a run to a state', () => {
    const check = { name: 'QA' };
    assert.equal(runResult(check, null).state, 'pending');
    assert.equal(runResult(check, { status: 'in_progress', run_number: 1, html_url: 'u' }).state, 'pending');
    assert.equal(runResult(check, { status: 'completed', conclusion: 'success', run_number: 1, html_url: 'u' }).state, 'passed');
    assert.equal(runResult(check, { status: 'completed', conclusion: 'failure', run_number: 1, html_url: 'u' }).text, '❌ Failed');
});

// A fake Octokit holding just what the command needs
// `commits` maps a SHA to its message and parent; the branch is at `head`
function fakeApi({ role = 'admin', runs = [], comments = [], head = 'h1', commits = { h1: { message: 'Fix: x', parent: 'h0' } } }) {
    const calls = [];
    const record = name => async params => {
        calls.push({ name, params });
        return { data: {} };
    };
    return {
        calls,
        paginate: async (method, params) => method(params),
        rest: {
            issues: {
                listComments: async () => comments,
                createComment: record('createComment'),
                update: record('update'),
            },
            repos: {
                getCollaboratorPermissionLevel: async () => ({ data: { role_name: role } }),
                getBranch: async () => ({ data: { commit: { sha: head } } }),
            },
            actions: { listWorkflowRuns: async () => ({ data: { workflow_runs: runs } }) },
            git: {
                deleteRef: record('deleteRef'),
                getCommit: async ({ commit_sha: sha }) => ({
                    data: { message: commits[sha]?.message || '', parents: [{ sha: commits[sha]?.parent || 'none' }] },
                }),
            },
        },
    };
}

function fakeCore() {
    const outputs = {};
    return { outputs, failed: null, setOutput: (key, value) => { outputs[key] = value; }, setFailed(message) { this.failed = message; } };
}

const issue = { number: 7, body: issueBody(meta, normaliseConfig({ phases })) };

test('/release is refused while a check has not passed', async () => {
    const api = fakeApi({ runs: [{ status: 'completed', conclusion: 'failure', run_number: 3, html_url: 'u', head_sha: 'h1' }] });
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core });
    await tracker.command({ issue, commentBody: '/release', login: 'someone' });
    assert.equal(core.outputs.refused, 'true');
    assert.equal(core.outputs.branch, undefined);
    assert.match(api.calls.find(call => call.name === 'createComment').params.body, /QA: ❌ Failed/);
});

test('/release goes ahead for a maintainer when every check passed', async () => {
    const api = fakeApi({ role: 'maintain', runs: [{ status: 'completed', conclusion: 'success', run_number: 3, html_url: 'u', head_sha: 'h1' }] });
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core });
    await tracker.command({ issue, commentBody: '/release', login: 'someone' });
    assert.equal(core.failed, null);
    assert.equal(core.outputs.branch, 'release/1.2.0');
    assert.equal(core.outputs.version, '1.2.0');
});

test('a writer cannot run /abandon', async () => {
    const api = fakeApi({ role: 'write' });
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core });
    await tracker.command({ issue, commentBody: '/abandon', login: 'someone' });
    assert.equal(core.outputs.refused, 'true');
    assert.ok(!api.calls.some(call => call.name === 'deleteRef'));
});

test('/abandon deletes the branch and closes the issue as not planned', async () => {
    const api = fakeApi({});
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core });
    await tracker.command({ issue, commentBody: '/abandon', login: 'someone' });
    assert.deepEqual(api.calls.find(call => call.name === 'deleteRef').params.ref, 'heads/release/1.2.0');
    assert.equal(api.calls.find(call => call.name === 'update').params.state_reason, 'not_planned');
});

test('nothing runs on a released issue', async () => {
    const api = fakeApi({ comments: [{ body: `<!-- release-tracker:post-release {} -->` }] });
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core });
    await tracker.command({ issue, commentBody: '/sync', login: 'someone' });
    assert.equal(core.outputs.refused, 'true');
});

const passedOn = sha => ({ status: 'completed', conclusion: 'success', run_number: 3, html_url: 'u', head_sha: sha });

test('/release is refused when the checks passed only on an older commit', async () => {
    const api = fakeApi({ head: 'h2', commits: { h2: { message: 'Fix: late fix', parent: 'h1' } }, runs: [passedOn('h1')] });
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core });
    await tracker.command({ issue, commentBody: '/release', login: 'someone' });
    assert.equal(core.outputs.refused, 'true');
    assert.match(api.calls.find(call => call.name === 'createComment').params.body, /QA: ⏸️ Not run on the latest commit/);
});

test('/release counts the runs on the commit under a [skip ci] preparation commit', async () => {
    const api = fakeApi({
        head: 'p1',
        commits: { p1: { message: 'CI: automatic commit for the new release [skip ci]', parent: 'h1' }, h1: { message: 'Fix: x', parent: 'h0' } },
        runs: [passedOn('h1')],
    });
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core });
    await tracker.command({ issue, commentBody: '/release', login: 'someone' });
    assert.equal(core.failed, null);
    assert.equal(core.outputs.branch, 'release/1.2.0');
});

// A refresh after a run completed on the branch, with no issue open yet
async function refreshAfterRun(branchExists) {
    const api = fakeApi({});
    api.rest.issues.listForRepo = async () => [];
    api.rest.issues.create = async params => {
        api.calls.push({ name: 'create', params });
        return { data: { number: 8 } };
    };
    api.rest.git.getRef = async () => {
        if (!branchExists) {
            throw Object.assign(new Error('Not Found'), { status: 404 });
        }
        return { data: {} };
    };
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core: fakeCore(), log: () => {} });
    await tracker.refresh('release/1.2.0');
    return api.calls.some(call => call.name === 'create');
}

test('refresh opens an issue for a release branch made by hand', async () => {
    assert.equal(await refreshAfterRun(true), true);
});

test('refresh opens no issue when the branch is gone, as after /abandon', async () => {
    assert.equal(await refreshAfterRun(false), false);
});

test('normaliseConfig refuses autoRelease with a checklist', () => {
    assert.throws(() => normaliseConfig({ phases, autoRelease: true, checklist: { items: ['Tested'] } }), /autoRelease/);
});

// A refresh of one open issue, with the release checks' runs given
async function autoRefresh({ autoRelease = true, runs = [passedOn('h1')], comments = [], branchExists = true }) {
    const api = fakeApi({ runs, comments });
    api.rest.issues.listForRepo = async () => [{ ...issue }];
    api.rest.issues.updateComment = async () => ({ data: {} });
    if (!branchExists) {
        api.rest.repos.getBranch = async () => {
            throw Object.assign(new Error('Not Found'), { status: 404 });
        };
    }
    api.rest.repos.getReleaseByTag = async () => {
        throw Object.assign(new Error('Not Found'), { status: 404 });
    };
    const core = fakeCore();
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases, autoRelease }), core, log: () => {} });
    await tracker.refresh('');
    return core.outputs;
}

test('refresh hands over a release whose checks passed, with autoRelease', async () => {
    const outputs = await autoRefresh({});
    assert.equal(outputs.sha, 'h1');
    assert.equal(outputs.issue, '7');
    assert.equal(outputs.branch, 'release/1.2.0');
    assert.equal(outputs.version, '1.2.0');
});

test('refresh releases nothing without autoRelease, while a check fails, or once released', async () => {
    assert.equal((await autoRefresh({ autoRelease: false })).sha, undefined);
    assert.equal((await autoRefresh({ runs: [{ ...passedOn('h1'), conclusion: 'failure' }] })).sha, undefined);
    assert.equal((await autoRefresh({ comments: [{ body: '<!-- release-tracker:post-release {} -->' }] })).sha, undefined);
});

test('refresh releases nothing when the branch is gone', async () => {
    assert.equal((await autoRefresh({ branchExists: false })).sha, undefined);
});

test('the issue says an autoRelease release goes out by itself', () => {
    assert.match(issueBody(meta, normaliseConfig({ phases, autoRelease: true })), /released automatically/);
});

test('a release started from the workflow remembers who started it', async () => {
    const api = fakeApi({});
    api.rest.issues.listForRepo = async () => [];
    api.rest.issues.create = async params => {
        api.calls.push({ name: 'create', params });
        return { data: { number: 9 } };
    };
    api.rest.git.getRef = async ({ ref }) => {
        if (ref !== 'heads/develop') {
            throw Object.assign(new Error('Not Found'), { status: 404 });
        }
        return { data: { object: { sha: 'd1' } } };
    };
    api.rest.git.createRef = async () => ({ data: {} });
    api.rest.repos.listTags = async () => [];
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases }), core: fakeCore() });
    await tracker.start({ type: 'release', version: '1.3.0', actor: 'fernando' });
    const created = api.calls.find(call => call.name === 'create');
    assert.equal(parseIssueMeta(created.params.body).starter, 'fernando');
});

// One released issue whose only publication check is a pull request in another repository
async function pullRequestRefresh({ pulls, checkRuns = [], comments = [] }) {
    const runs = [{ status: 'completed', conclusion: 'success', run_number: 1, html_url: 'u' }];
    const prPhases = [phases[0], { id: 'post-release', title: 'Downstream', checks: [{ name: 'Officio bump', pullRequest: 'Update: form-suite ^{version}', repo: 'uniquesca/officio' }] }];
    const startedIssue = { number: 7, body: issueBody({ ...meta, starter: 'fernando' }, normaliseConfig({ phases: prPhases })) };
    const api = fakeApi({ runs, comments: [{ body: '<!-- release-tracker:post-release {} -->' }, ...comments] });
    api.rest.issues.listForRepo = async () => [startedIssue];
    api.rest.issues.updateComment = async params => {
        api.calls.push({ name: 'updateComment', params });
        return { data: {} };
    };
    api.rest.pulls = { list: async () => ({ data: pulls }) };
    api.rest.checks = { listForRef: async () => checkRuns };
    const tracker = createTracker({ api, repo: { owner: 'o', repo: 'r' }, config: normaliseConfig({ phases: prPhases }), core: fakeCore() });
    await tracker.refresh('');
    return api.calls;
}

const bumpPull = { number: 12, title: 'Update: form-suite ^1.2.0', html_url: 'u', state: 'open', merged_at: null, head: { sha: 's' } };

test('a merged pull request passes and closes the issue', async () => {
    const calls = await pullRequestRefresh({ pulls: [{ ...bumpPull, state: 'closed', merged_at: '2026-01-01' }] });
    assert.ok(calls.some(call => call.name === 'update' && call.params.state === 'closed'));
});

test('an open pull request whose checks failed tells the starter, once', async () => {
    const checkRuns = [{ name: 'E2E result', conclusion: 'failure' }, { name: 'QA', conclusion: 'success' }];
    const calls = await pullRequestRefresh({ pulls: [bumpPull], checkRuns });
    const isAlert = call => call.name === 'createComment' && /release failed/.test(call.params.body);
    const alerts = calls.filter(isAlert);
    assert.equal(alerts.length, 1);
    assert.match(alerts[0].params.body, /^@fernando /);
    assert.match(alerts[0].params.body, /Checks failed: E2E result/);
    assert.ok(calls.some(call => call.name === 'updateComment' && /#12/.test(call.params.body)));

    const again = await pullRequestRefresh({ pulls: [bumpPull], checkRuns, comments: [{ body: alerts[0].params.body }] });
    assert.equal(again.filter(isAlert).length, 0);
});

test('a pull request not opened yet, or still running, is pending and tells nobody', async () => {
    for (const pulls of [[], [{ ...bumpPull, title: 'Update: something else' }], [bumpPull]]) {
        const calls = await pullRequestRefresh({ pulls, checkRuns: [{ name: 'QA', conclusion: null }] });
        assert.ok(!calls.some(call => call.name === 'createComment' && /release failed/.test(call.params.body)));
        assert.ok(!calls.some(call => call.name === 'update'));
    }
});

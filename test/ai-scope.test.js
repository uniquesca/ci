import test from 'node:test';
import assert from 'node:assert/strict';
import { clickUpScope, normaliseScope } from '../src/ai-scope.js';

const raw = {
    single: false,
    summary: 'The library has to carry the context before the app can send it.',
    parts: [
        { id: 'P1', repository: 'sentry-lib', title: 'Add event context', what: 'A `with()` method.', promises: 'EventContext::with()', release: 'minor', why_release: 'adds a method' },
        { id: 'P2', repository: 'uniquesca/officio', title: 'Send the context', what: 'Use it.', waits_on: ['P1'], release: 'none' },
    ],
};

test('a split scope keeps its parts, with the owner added and the order checked', () => {
    const { scope, problems } = normaliseScope(raw, 'uniquesca/officio');

    assert.deepEqual(problems, []);
    assert.equal(scope.single, false);
    assert.deepEqual(scope.parts.map((p) => [p.id, p.repository, p.waits_on, p.release]), [
        ['P1', 'uniquesca/sentry-lib', [], 'minor'],
        ['P2', 'uniquesca/officio', ['P1'], 'none'],
    ]);
});

test('one part in this repository is an ordinary task, one part elsewhere is not', () => {
    assert.equal(normaliseScope({ parts: [raw.parts[1]] }, 'uniquesca/officio').scope.single, true);
    assert.equal(normaliseScope({ parts: [raw.parts[0]] }, 'uniquesca/officio').scope.single, false);
    assert.equal(normaliseScope({ single: true, parts: raw.parts }, 'uniquesca/officio').scope.single, true);
    assert.equal(normaliseScope({ parts: [] }, 'uniquesca/officio').scope.single, true);
});

test('a part can only wait on an earlier one', () => {
    const { scope, problems } = normaliseScope({
        parts: [{ ...raw.parts[0], waits_on: ['P2'] }, raw.parts[1]],
    }, 'uniquesca/officio');

    assert.deepEqual(scope.parts[0].waits_on, []);
    assert.match(problems[0], /P1 waits on P2/);
});

test('a scope that cannot be used reads as none', () => {
    assert.equal(normaliseScope('nonsense', 'uniquesca/officio').scope, null);
    const many = Array.from({ length: 7 }, (_, i) => ({ id: `P${i + 1}`, repository: `r${i}` }));
    assert.equal(normaliseScope({ parts: many }, 'uniquesca/officio').scope, null);
    assert.equal(normaliseScope({ parts: [{ id: 'X', repository: 'a' }, { id: 'P1', repository: 'bad repo!' }] }, 'uniquesca/officio').scope.parts.length, 0);
});

test('ClickUp gets the scope as a numbered list of parts', () => {
    const blocks = clickUpScope(normaliseScope(raw, 'uniquesca/officio').scope);
    const text = blocks.map((b) => b.text).join('');

    assert.ok(text.startsWith('AI scope\n\n'));
    assert.match(text, /P1 \[sentry-lib\] Add event context\n/);
    assert.match(text, /Promises the parts after it: EventContext::with\(\)/);
    assert.match(text, /Waits on: P1/);
    assert.equal(blocks.filter((b) => b.attributes?.list?.list === 'ordered').length, 2);
    assert.doesNotMatch(text, /Release: none/);
});

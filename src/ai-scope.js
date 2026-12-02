// The scope a planning agent wrote for a ClickUp task: whether the task fits one repository, or has
// to be split into parts, one repository each, built in order. A split task becomes subtasks once a
// person approves the scope, and each subtask is then planned on its own.
import { inlineBlocks } from './ai-plan.js';

export const SCOPE_TITLE = 'AI scope';

const MAX_PARTS = 6;
const REPO = /^[\w.-]+\/[\w.-]+$/;
const RELEASES = ['major', 'minor', 'patch', 'none'];

function line(value, max = 600) {
    const text = typeof value === 'string' || typeof value === 'number' ? String(value) : '';
    const flat = text.replace(/\s+/g, ' ').trim();
    return flat.length > max ? flat.slice(0, max - 1).trimEnd() + '…' : flat;
}

/**
 * Checks what the agent wrote against the repository being planned in, `owner/name`. Returns null
 * for anything that cannot be used, which the workflow takes as a task that fits one repository:
 * scoping can add a step, never stop the planning.
 */
export function normaliseScope(raw, repository) {
    const problems = [];
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return { scope: null, problems: ['the scope is not a JSON object'] };
    }
    const owner = repository.split('/')[0];
    const seen = new Set();
    const parts = [];
    for (const item of Array.isArray(raw.parts) ? raw.parts : []) {
        const id = line(item?.id, 10);
        let repo = line(item?.repository, 100);
        if (repo && !repo.includes('/')) {
            repo = `${owner}/${repo}`;
        }
        if (!/^P\d{1,2}$/.test(id) || seen.has(id)) {
            problems.push(`a part has no usable id (${id || 'none'}) - dropped`);
            continue;
        }
        if (!REPO.test(repo)) {
            problems.push(`${id} names no repository - dropped`);
            continue;
        }
        const waitsOn = (Array.isArray(item.waits_on) ? item.waits_on : []).map((w) => line(w, 10));
        const unknown = waitsOn.filter((w) => !seen.has(w));
        if (unknown.length) {
            problems.push(`${id} waits on ${unknown.join(', ')}, which is not an earlier part - dropped from it`);
        }
        const release = RELEASES.includes(line(item.release)) ? line(item.release) : 'none';
        seen.add(id);
        parts.push({
            id,
            repository: repo,
            title: line(item.title, 120),
            what: line(item.what, 1500),
            promises: line(item.promises, 1000),
            waits_on: waitsOn.filter((w) => seen.has(w) && w !== id),
            release,
            why_release: line(item.why_release, 300),
        });
    }
    if (parts.length > MAX_PARTS) {
        problems.push(`${parts.length} parts is more than ${MAX_PARTS} - the scope is not used`);
        return { scope: null, problems };
    }

    // One part in this repository is the ordinary task. One part anywhere else is not: the work
    // belongs to another repository, which only a subtask can point the harness at.
    const single = raw.single === true || parts.length === 0 || (parts.length === 1 && parts[0].repository === repository);
    return {
        scope: { single, summary: line(raw.summary, 1500), parts: single ? [] : parts },
        problems,
    };
}

/** The scope as ClickUp comment blocks, under the title the next run finds it by. */
export function clickUpScope(scope) {
    const bold = (text) => ({ text, attributes: { bold: true } });
    const blocks = [bold(SCOPE_TITLE), { text: '\n' }, { text: '\n' }];
    const end = (attributes) => blocks.push(attributes ? { text: '\n', attributes } : { text: '\n' });

    blocks.push(...inlineBlocks(scope.summary));
    end();
    blocks.push({ text: '\n' });

    for (const part of scope.parts) {
        const name = part.repository.split('/')[1];
        blocks.push(bold(`${part.id} [${name}] `), ...inlineBlocks(part.title));
        end({ list: { list: 'ordered' } });
        blocks.push(...inlineBlocks(part.what));
        end({ list: { list: 'bullet' }, indent: 1 });
        if (part.promises) {
            blocks.push(bold('Promises the parts after it: '), ...inlineBlocks(part.promises));
            end({ list: { list: 'bullet' }, indent: 1 });
        }
        if (part.waits_on.length) {
            blocks.push(bold('Waits on: '), { text: part.waits_on.join(', ') });
            end({ list: { list: 'bullet' }, indent: 1 });
        }
        if (part.release !== 'none') {
            blocks.push(bold('Release: '), { text: part.release }, ...(part.why_release ? [{ text: ' - ' }, ...inlineBlocks(part.why_release)] : []));
            end({ list: { list: 'bullet' }, indent: 1 });
        }
    }
    return blocks;
}

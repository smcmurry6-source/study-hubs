import assert from 'node:assert/strict';
import test from 'node:test';
import { assertSafeWorkspace, promptFor, slugifyTitle } from './task.mjs';

test('slugifies a brief title for a branch name', () => {
  assert.equal(slugifyTitle('T-06: Task helper & dry-run'), 't-06-task-helper-and-dry-run');
});

test('cuts a long title at a whole word', () => {
  const slug = slugifyTitle('T-12: spaced review per hub, the daily plan and readiness');
  assert.equal(slug, 't-12-spaced-review-per-hub-the-daily');
  assert.ok(slug.length <= 40);
});

test('the prompt points the agent at the brief and the boards branch, never main', () => {
  const prompt = promptFor('docs/boards/tasks/T-12.md', 'claude/boards-hub');
  assert.match(prompt, /AGENTS\.md/);
  assert.match(prompt, /docs\/boards\/tasks\/T-12\.md/);
  assert.match(prompt, /draft PR into claude\/boards-hub, never into main/);
});

test('refuses to run on main', () => {
  assert.throws(() => assertSafeWorkspace({ branch: 'main', dirty: false }), /on main/);
});

test('refuses to run with a dirty working tree', () => {
  assert.throws(() => assertSafeWorkspace({ branch: 'claude/boards-hub', dirty: true }), /dirty working tree/);
});

test('refuses a detached HEAD', () => {
  assert.throws(() => assertSafeWorkspace({ branch: '', dirty: false }), /detached HEAD/);
});

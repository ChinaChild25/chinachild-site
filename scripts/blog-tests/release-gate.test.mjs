import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import test from "node:test";

const { ignoreCommand } = JSON.parse(readFileSync("vercel.json", "utf8"));
const articleSubject = readFileSync(".github/workflows/publish-scheduled-blog.yml", "utf8").match(/git commit -m "(.+)"/)?.[1];

test("only the scheduled article starts a Vercel build", t => {
  const root = mkdtempSync(path.join(os.tmpdir(), "release-gate-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  execFileSync("git", ["init", "-q", root]);
  // Vercel: exit 1 builds, exit 0 skips.
  const builds = subject => {
    execFileSync("git", ["-C", root, "-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "-q", "--allow-empty", "-m", subject]);
    const { status } = spawnSync("sh", ["-c", ignoreCommand], { cwd: root });
    assert.ok(status === 0 || status === 1, `unexpected exit ${status}`);
    return status === 1;
  };

  assert.ok(ignoreCommand.length <= 256);
  // Unreadable history must not hold an article back.
  assert.equal(spawnSync("sh", ["-c", ignoreCommand], { cwd: root }).status, 1);
  assert.ok(articleSubject);
  assert.equal(builds(articleSubject), true);
  assert.equal(builds("feat: ordinary site change"), false);
  assert.equal(builds(`Revert "${articleSubject}"`), false);
});

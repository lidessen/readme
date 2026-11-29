import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { search } from "./search-principles";

let root: string;
beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), "principles-search-"));
  for (const dir of ["theory/deep", "theory/archive", "skills/example/references", "notes/nested"]) await mkdir(join(root, dir), { recursive: true });
  const files: Record<string, string> = {
    "PRINCIPLES-INDEX.md": "# Index\n| 主题 | 搜索关键词 | 来源 | 状态 |\n| --- | --- | --- | --- |\n| Loop | harness terminal | source | 方法摘编 |",
    "theory/deep/a.md": "# Harness\nA terminal tool returns feedback.\n## Other\nUnrelated text.",
    "theory/archive/old.md": "# Harness terminal archived",
    "skills/example/SKILL.md": "---\ndescription: harness terminal\n---\n# Example\nBody",
    "skills/example/references/a.md": "# Harness terminal reference",
    "notes/a.md": "# A note\nHarness terminal body",
    "notes/a.en.md": "# Harness terminal translation",
    "notes/nested/a.md": "# Harness terminal nested",
  };
  await Promise.all(Object.entries(files).map(([path, text]) => writeFile(join(root, path), text)));
});
afterAll(async () => { await rm(root, { recursive: true, force: true }); });

test("searches allowed sources and ranks title and keywords above body", async () => {
  const results = await search("harness terminal", { root, limit: 20 });
  expect(new Set(results.map((r) => r.kind))).toEqual(new Set(["index", "theory", "skill", "note"]));
  expect(results.find((r) => r.kind === "index")!.score).toBeGreaterThan(results.find((r) => r.kind === "note")!.score);
  expect(results.every((r) => !/archive|references|\.en\.md|nested/.test(r.path))).toBe(true);
  expect(results.find((r) => r.path === "theory/deep/a.md")?.snippet).toContain("terminal tool");
});
test("filters kind and limits results", async () => {
  const results = await search("harness", { root, kind: "theory", limit: 1 });
  expect(results).toHaveLength(1);
  expect(results[0]?.title).toBe("Harness");
  expect(await search("not-present", { root })).toEqual([]);
});
test("CLI validates options and emits JSON", async () => {
  const script = join(import.meta.dir, "search-principles.ts");
  const good = Bun.spawn([process.execPath, script, "harness", "--kind", "theory", "--limit", "1", "--json"], { stdout: "pipe" });
  const parsed = JSON.parse(await new Response(good.stdout).text());
  expect(await good.exited).toBe(0);
  expect(parsed).toHaveLength(1);
  expect(parsed[0].kind).toBe("theory");
  const bad = Bun.spawn([process.execPath, script, "harness", "--limit", "0"], { stderr: "pipe" });
  expect(await new Response(bad.stderr).text()).toContain("positive integer");
  expect(await bad.exited).not.toBe(0);
});

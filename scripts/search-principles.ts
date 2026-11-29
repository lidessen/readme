import { readdir, readFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

type Kind = "index" | "theory" | "skill" | "note";
type Entry = { path: string; title: string; kind: Kind; keywords: string; body: string };
export type Result = { path: string; title: string; kind: Kind; score: number; snippet: string };
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));

async function walk(dir: string): Promise<string[]> {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  const files = await Promise.all(entries.map(async (entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "archive" && dir.endsWith("theory") ? [] : walk(path);
    return entry.isFile() && entry.name.endsWith(".md") ? [path] : [];
  }));
  return files.flat();
}

function sections(path: string, kind: Kind, text: string): Entry[] {
  const lines = text.split(/\r?\n/);
  const entries: Entry[] = [];
  let title = path, body: string[] = [], keywords = "";
  const flush = () => { if (body.length || title !== path) entries.push({ path, kind, title, keywords, body: body.join(" ") }); };
  for (const line of lines) {
    // Index rows are independent search records; the second column contains keywords.
    if (kind === "index" && /^\|/.test(line)) {
      const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
      if (cells.length >= 4 && cells[0] !== "主题" && !/^[- :]+$/.test(cells[0])) {
        entries.push({ path, kind, title: cells[0]!, keywords: cells[1]!, body: cells.slice(2).join(" ") });
      }
      continue;
    }
    const heading = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (heading) { flush(); title = heading[1]!; body = []; keywords = ""; }
    else {
      const field = line.match(/^(?:keywords|tags|description):\s*(.*)/i);
      if (field) keywords += ` ${field[1]}`;
      body.push(line);
    }
  }
  flush();
  return entries;
}

export async function search(query: string, options: { root?: string; kind?: Kind; limit?: number } = {}): Promise<Result[]> {
  const base = options.root ?? root;
  const groups: [Kind, string[]][] = [
    ["index", [join(base, "PRINCIPLES-INDEX.md")]],
    ["theory", await walk(join(base, "theory"))],
    ["skill", (await walk(join(base, "skills"))).filter((p) => /^skills\/[^/]+\/SKILL\.md$/.test(relative(base, p)))],
    ["note", (await walk(join(base, "notes"))).filter((p) => /^notes\/[^/]+\.md$/.test(relative(base, p)) && !p.endsWith(".en.md"))],
  ];
  const terms = [...new Set(query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean))];
  if (!terms.length) return [];
  const results: Result[] = [];
  for (const [kind, files] of groups) {
    if (options.kind && options.kind !== kind) continue;
    for (const file of files.sort()) {
      let content: string;
      try { content = await readFile(file, "utf8"); }
      catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") continue; throw error; }
      for (const entry of sections(relative(base, file), kind, content)) {
        const title = entry.title.toLocaleLowerCase(), keywords = entry.keywords.toLocaleLowerCase(), body = entry.body.toLocaleLowerCase();
        const score = terms.reduce((sum, term) => sum + (title.includes(term) ? 8 : 0) + (keywords.includes(term) ? 5 : 0) + (body.includes(term) ? 1 : 0), 0);
        if (!score) continue;
        const clean = entry.body.replace(/\s+/g, " ").trim();
        const position = terms.map((term) => clean.toLocaleLowerCase().indexOf(term)).filter((n) => n >= 0).sort((a, b) => a - b)[0] ?? 0;
        const start = Math.max(0, position - 45);
        results.push({ path: entry.path, title: entry.title, kind, score, snippet: `${start ? "…" : ""}${clean.slice(start, start + 160)}${start + 160 < clean.length ? "…" : ""}` });
      }
    }
  }
  return results.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path) || a.title.localeCompare(b.title)).slice(0, options.limit ?? 10);
}

async function main(args: string[]) {
  let kind: Kind | undefined, limit = 10, json = false;
  const query: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === "--json") json = true;
    else if (arg === "--kind") {
      const value = args[++i];
      if (!value || !["index", "theory", "skill", "note"].includes(value)) throw new Error("--kind must be index, theory, skill, or note");
      kind = value as Kind;
    } else if (arg === "--limit") {
      const value = args[++i];
      if (!value || !/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) throw new Error("--limit must be a positive integer");
      limit = Number(value);
    } else if (arg.startsWith("-")) throw new Error(`Unknown option: ${arg}`);
    else query.push(arg);
  }
  if (!query.length || !query.join(" ").trim()) throw new Error("Usage: search-principles <query> [--kind index|theory|skill|note] [--limit n] [--json]");
  const results = await search(query.join(" "), { kind, limit });
  console.log(json ? JSON.stringify(results, null, 2) : results.map((r) => `${r.path} [${r.kind}, ${r.score}] ${r.title}\n  ${r.snippet}`).join("\n"));
}
if (import.meta.main) main(process.argv.slice(2)).catch((error: Error) => { console.error(error.message); process.exitCode = 1; });

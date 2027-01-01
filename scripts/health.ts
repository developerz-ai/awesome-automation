// Looks at every project: last commit and archived state on GitHub, and if the page of a product still answers.
// Writes data/status.json, and results/attention.md: what a person must look at. Needs `gh`, signed in.
import { join } from "node:path";
import {
  type Entry,
  keyOf,
  loadSections,
  loadStatus,
  type Result,
  type Status,
} from "../src/data.ts";

const ROOT = join(import.meta.dir, "..");
const PER_CALL = 40;
type Repo = {
  isArchived: boolean;
  defaultBranchRef: { target: { committedDate?: string } } | null;
} | null;
/** What one look at a project says. `undefined`: no answer, which says nothing about the project. */
export type Seen =
  { changed?: string; archived?: boolean } | "missing" | undefined;

async function repositories(entries: Entry[]): Promise<Map<string, Seen>> {
  const seen = new Map<string, Seen>();
  const parts = Array.from(
    { length: Math.ceil(entries.length / PER_CALL) },
    (_, i) => entries.slice(i * PER_CALL, (i + 1) * PER_CALL),
  );
  await Promise.all(
    parts.map(async (part) => {
      const query = `query{${part
        .map((e, i) => {
          const [owner, name] = (e.repo ?? "").split("/");
          return `r${i}:repository(owner:${JSON.stringify(owner)},name:${JSON.stringify(name)}){isArchived defaultBranchRef{target{...on Commit{committedDate}}}}`;
        })
        .join(" ")}}`;
      // gh exits 1 when one repository is missing, and still prints the others.
      const child = Bun.spawn(
        ["gh", "api", "graphql", "-f", `query=${query}`],
        { stdout: "pipe", stderr: "pipe", timeout: 60_000 },
      );
      const [out, err] = await Promise.all([
        child.stdout.text(),
        child.stderr.text(),
      ]);
      await child.exited;
      const data: Record<string, Repo> | undefined = out.startsWith("{")
        ? JSON.parse(out).data
        : undefined;
      if (!data) throw new Error(`GitHub did not answer: ${err || out}`);
      for (const [i, e] of part.entries()) {
        const r = data[`r${i}`];
        seen.set(
          keyOf(e),
          r
            ? {
                changed: r.defaultBranchRef?.target.committedDate?.slice(0, 10),
                archived: r.isArchived,
              }
            : "missing",
        );
      }
    }),
  );
  return seen;
}

/** Only "not found" and "gone" count: many sites refuse programs, and that is fine. */
async function page(url: string): Promise<Seen> {
  try {
    const { status } = await fetch(url, {
      headers: { "user-agent": "link-check" },
      signal: AbortSignal.timeout(20_000),
    });
    return status === 404 || status === 410 ? "missing" : {};
  } catch {
    return undefined;
  }
}

export function next(before: Result = {}, seen: Seen): Result {
  if (seen === undefined) return before;
  if (seen === "missing")
    return { ...before, missing: (before.missing ?? 0) + 1 };
  return {
    ...(seen.changed ? { changed: seen.changed } : {}),
    ...(seen.archived ? { archived: true } : {}),
  };
}

/** One line per entry that broke a rule of the list. */
export function attention(status: Status, today: string): string[] {
  const year = new Date(Date.parse(today) - 365 * 86_400_000)
    .toISOString()
    .slice(0, 10);
  return Object.entries(status.entries).flatMap(([key, r]) => {
    const why = r.archived
      ? "is archived"
      : (r.missing ?? 0) >= 2
        ? `was missing in ${r.missing} checks in a row`
        : r.changed && r.changed < year
          ? `has no commit since ${r.changed}`
          : "";
    return why ? [`- [ ] \`${key}\` ${why}`] : [];
  });
}

if (import.meta.main) {
  const entries = (await loadSections()).flatMap((s) => s.entries);
  const before = await loadStatus();
  const today = new Date().toISOString().slice(0, 10);
  const [repos, pages] = await Promise.all([
    repositories(entries.filter((e) => e.repo)),
    Promise.all(
      entries
        .filter((e) => !e.repo)
        .map(async (e) => [keyOf(e), await page(e.url ?? "")] as const),
    ),
  ]);
  const seen = new Map([...repos, ...pages]);
  const status: Status = {
    checked: today,
    entries: Object.fromEntries(
      entries.map((e) => [
        keyOf(e),
        next(before.entries[keyOf(e)], seen.get(keyOf(e))),
      ]),
    ),
  };
  const lines = attention(status, today);
  await Bun.write(
    join(ROOT, "data/status.json"),
    `${JSON.stringify(status, null, 2)}\n`,
  );
  await Bun.write(join(ROOT, "results/attention.md"), lines.join("\n"));
  console.log(
    `looked at ${entries.length} projects; ${lines.length} need a person`,
  );
  for (const l of lines) console.log(l);
  for (const [key, s] of seen)
    if (s === undefined || s === "missing")
      console.log(`${key}: ${s ?? "no answer"}`);
}

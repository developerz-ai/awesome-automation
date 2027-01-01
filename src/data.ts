import { join } from "node:path";

const DATA = join(import.meta.dir, "..", "data");

/** open: every part. core: open, with paid parts under another licence. source: you can read it, its use is limited. */
export const LICENCES = {
  open: "open source",
  core: "open core",
  source: "source available",
  closed: "closed",
} as const;
export type Licence = keyof typeof LICENCES;

export interface Entry {
  name: string;
  /** GitHub `owner/name`. This, `url`, or both. */
  repo?: string;
  url?: string;
  licence: Licence;
  /** Has a repository, but is used as a hosted service. */
  hosted?: boolean;
  /** The hosted service has a free plan. */
  free?: boolean;
  what: string;
  /** Ends the sentence "Pick it when …". Required on a pick. */
  when?: string;
  note?: string;
  pick?: boolean;
  /** Made by the people who keep this list. Marked everywhere. */
  ours?: boolean;
}

export interface Section {
  id: string;
  title: string;
  /** Ends the sentence "I want to …". */
  need: string;
  /** Names of entries in other sections that fit here too. */
  see?: string[];
  entries: Entry[];
}

export interface Stopped {
  name: string;
  repo: string;
  /** Year and month. */
  since: string;
  why: string;
  instead: string[];
}

export interface Result {
  /** Day of the last commit. */
  changed?: string;
  archived?: boolean;
  /** Weekly checks in a row in which the repository or page was missing. */
  missing?: number;
}

export interface Status {
  checked: string;
  entries: Record<string, Result>;
}

const MAX_OURS = 4;
const MAX_PICKS = 4;
const MAX_WHAT = 170;
const PRAISE =
  /\b(best|amazing|awesome|blazing|powerful|ultimate|revolutionary|world-class|cutting-edge|seamless(ly)?|robust|leading|next-gen(eration)?|easy|easily|simply|fastest)\b/i;
const KEYS = new Set([
  "name",
  "repo",
  "url",
  "licence",
  "hosted",
  "free",
  "what",
  "when",
  "note",
  "pick",
  "ours",
]);

async function yaml<T>(file: string): Promise<T> {
  return Bun.YAML.parse(await Bun.file(join(DATA, file)).text()) as T;
}

export const keyOf = (e: Entry): string => e.repo ?? e.url ?? e.name;
export const linkOf = (e: Entry): string =>
  e.url ?? `https://github.com/${e.repo}`;
/** You can run it on your own machine or server. */
export const selfHosted = (e: Entry): boolean =>
  e.repo !== undefined && !e.hosted;
/** The short facts behind a name. */
export const facts = (e: Entry): string[] => [
  LICENCES[e.licence],
  ...(selfHosted(e) ? [] : e.free ? ["free plan"] : []),
];

export async function loadSections(): Promise<Section[]> {
  const list = await yaml<Omit<Section, "entries">[]>("sections.yml");
  return Promise.all(
    list.map(async (s) => ({
      ...s,
      entries: await yaml<Entry[]>(`${s.id}.yml`),
    })),
  );
}

export const loadStopped = (): Promise<Stopped[]> => yaml("stopped.yml");

export async function loadStatus(): Promise<Status> {
  const file = Bun.file(join(DATA, "status.json"));
  return (await file.exists()) ? file.json() : { checked: "", entries: {} };
}

const outOfOrder = (names: string[]): string | undefined => {
  const sorted = names.toSorted((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" }),
  );
  return names.find((n, i) => n !== sorted[i]);
};

/** Every rule of the list that a machine can check. Returns one line per problem. */
export function problems(sections: Section[], stopped: Stopped[]): string[] {
  const out: string[] = [];
  const all = sections.flatMap((s) => s.entries);
  const names = new Set(all.map((e) => e.name));
  const seen = new Set<string>();
  for (const s of sections) {
    const late = outOfOrder(
      s.entries.filter((e) => !e.pick).map((e) => e.name),
    );
    if (late)
      out.push(
        `${s.id}: "${late}" is out of order; after the picks, entries go from A to Z`,
      );
    if (s.entries.some((e, i) => e.pick && i > 0 && !s.entries[i - 1]?.pick))
      out.push(`${s.id}: the picks come first`);
    const picks = s.entries.filter((e) => e.pick).length;
    if (picks < 1 || picks > MAX_PICKS)
      out.push(`${s.id}: has ${picks} picks, allowed are 1 to ${MAX_PICKS}`);
    if (s.entries[0]?.ours) out.push(`${s.id}: our own project is first`);
    for (const name of s.see ?? [])
      if (!names.has(name) || s.entries.some((e) => e.name === name))
        out.push(
          `${s.id}: see "${name}" must name an entry of another section`,
        );
    for (const e of s.entries) {
      const at = `${s.id}: ${e.name}`;
      for (const key of Object.keys(e))
        if (!KEYS.has(key)) out.push(`${at}: unknown key "${key}"`);
      for (const id of [e.name, keyOf(e)].map((x) => x.toLowerCase())) {
        if (seen.has(id) && id !== e.name.toLowerCase())
          out.push(`${at}: is in the list twice`);
        seen.add(id);
      }
      if (!e.repo && !e.url) out.push(`${at}: needs repo or url`);
      if (e.repo && !/^[\w.-]+\/[\w.-]+$/.test(e.repo))
        out.push(`${at}: repo must be owner/name`);
      if (e.url && !e.url.startsWith("https://"))
        out.push(`${at}: url must start with https://`);
      if (!(e.licence in LICENCES))
        out.push(
          `${at}: licence must be one of ${Object.keys(LICENCES).join(", ")}`,
        );
      if ((e.licence === "closed") === (e.repo !== undefined))
        out.push(`${at}: closed products have a url, all others a repo`);
      if (!e.what?.endsWith("."))
        out.push(`${at}: "what" must end with a full stop`);
      if (e.what?.length > MAX_WHAT)
        out.push(
          `${at}: "what" has ${e.what.length} characters, allowed are ${MAX_WHAT}`,
        );
      const praise = PRAISE.exec(`${e.what} ${e.when ?? ""} ${e.note ?? ""}`);
      if (praise) out.push(`${at}: say what it does, without "${praise[0]}"`);
      if (Boolean(e.pick) !== Boolean(e.when))
        out.push(`${at}: a pick needs "when", and only a pick has it`);
      if (e.repo?.startsWith("developerz-ai/") && !e.ours)
        out.push(`${at}: is ours and does not say so`);
    }
  }
  const ours = all.filter((e) => e.ours).length;
  if (ours > MAX_OURS)
    out.push(`${ours} projects are ours, allowed are ${MAX_OURS}`);
  const late = outOfOrder(stopped.map((s) => s.name));
  if (late) out.push(`stopped: "${late}" is out of order`);
  const listed = new Set(all.map((e) => e.repo?.toLowerCase()));
  for (const s of stopped) {
    if (listed.has(s.repo.toLowerCase()))
      out.push(`stopped: ${s.name} is also in the list`);
    if (!/^\d{4}-\d\d$/.test(s.since))
      out.push(`stopped: ${s.name}: since must be year-month`);
    if (!s.instead.length)
      out.push(`stopped: ${s.name}: says nothing to use instead`);
    for (const name of s.instead)
      if (!names.has(name))
        out.push(`stopped: ${s.name}: "${name}" is not in the list`);
  }
  return out;
}

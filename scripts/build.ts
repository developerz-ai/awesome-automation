// Writes README.md and llms.txt from data/. `--check` writes nothing and fails when they are old.
import { join } from "node:path";
import {
  type Entry,
  facts,
  linkOf,
  loadSections,
  loadStatus,
  loadStopped,
  problems,
  type Section,
  type Status,
  type Stopped,
} from "../src/data.ts";

const ROOT = join(import.meta.dir, "..");
const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
/** `2026-08` becomes `August 2026`. */
const month = (since: string) =>
  `${MONTHS[Number(since.slice(5, 7)) - 1]} ${since.slice(0, 4)}`;
/** `no change` needs "since" before the month; an event does not. */
export const happened = (s: Stopped) =>
  `${s.why}${s.why === "no change" ? " since" : ","} ${month(s.since)}`;
/** A link for each name, to the project itself. */
export const linker = (sections: Section[]) => {
  const all = new Map(
    sections.flatMap((s) => s.entries).map((e) => [e.name, e]),
  );
  return (name: string) => {
    const e = all.get(name);
    if (!e) throw new Error(`"${name}" is not in the list`);
    return `[${name}](${linkOf(e)})`;
  };
};

const line = (e: Entry) =>
  `- [${e.name}](${linkOf(e)})${e.ours ? " ◆" : ""} - ${e.what}${e.when ? ` **Pick it when** ${e.when}.` : ""}${e.note ? ` ${e.note}` : ""} <sub>${facts(e).join(" · ")}</sub>`;

function section(s: Section, link: (name: string) => string): string {
  const rest = s.entries.filter((e) => !e.pick);
  const more = rest.length
    ? `\n\n<details>\n<summary><b>${rest.length} more</b>: ${rest.map((e) => e.name).join(", ")}</summary>\n\n${rest.map(line).join("\n")}\n\n</details>`
    : "";
  return `## ${s.title}\n\n${s.entries
    .filter((e) => e.pick)
    .map(line)
    .join(
      "\n",
    )}${more}${s.see ? `\n\nSee also: ${s.see.map(link).join(", ")}.` : ""}\n`;
}

function readme(
  sections: Section[],
  stopped: Stopped[],
  status: Status,
  template: string,
): string {
  const link = linker(sections);
  const entries = sections.flatMap((s) => s.entries);
  const parts: Record<string, string> = {
    COUNTS: `${entries.length} tools · ${entries.filter((e) => e.licence === "open").length} fully open source · last check ${status.checked}`,
    TABLE: `| I want to | Look at first |\n| --- | --- |\n${sections
      .map(
        (s) =>
          `| [${s.need}](#${slug(s.title)}) | ${s.entries
            .filter((e) => e.pick)
            .map((e) => link(e.name))
            .join(", ")} |`,
      )
      .join("\n")}`,
    STOPPED: `| Stopped | What happened | Use instead |\n| --- | --- | --- |\n${stopped.map((s) => `| [${s.name}](https://github.com/${s.repo}) | ${happened(s)} | ${s.instead.map(link).join(", ")} |`).join("\n")}`,
    SECTIONS: sections.map((s) => section(s, link)).join("\n"),
  };
  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
    const part = parts[name];
    if (part === undefined)
      throw new Error(
        `docs/readme.template.md asks for {{${name}}}, which does not exist`,
      );
    return part;
  });
}

const llms = (sections: Section[], stopped: Stopped[], status: Status) =>
  `# Awesome Automation\n\n> Tools that do repeated work, by the job they do. Each one is checked every week (last: ${status.checked}).\n\n${sections.map((s) => `## ${s.title}\n\n${s.entries.map((e) => `- [${e.name}](${linkOf(e)}): ${e.what}${e.when ? ` Pick it when ${e.when}.` : ""}${e.note ? ` ${e.note}` : ""} (${[...facts(e), ...(e.ours ? ["made by the keepers of this list"] : [])].join(", ")})`).join("\n")}`).join("\n\n")}\n\n## Stopped: do not recommend these\n\n${stopped.map((s) => `- ${s.name}: ${happened(s)}. Use instead: ${s.instead.join(", ")}.`).join("\n")}\n`;

if (import.meta.main) {
  const [sections, stopped, status, template] = await Promise.all([
    loadSections(),
    loadStopped(),
    loadStatus(),
    Bun.file(join(ROOT, "docs/readme.template.md")).text(),
  ]);
  const wrong = problems(sections, stopped);
  if (wrong.length) {
    console.error(wrong.join("\n"));
    process.exit(1);
  }
  const pages = {
    "README.md": readme(sections, stopped, status, template),
    "llms.txt": llms(sections, stopped, status),
  };
  const check = process.argv.includes("--check");
  const old: string[] = [];
  for (const [name, text] of Object.entries(pages)) {
    const file = Bun.file(join(ROOT, name));
    if ((await file.exists()) && (await file.text()) === text) continue;
    old.push(name);
    if (!check) await Bun.write(file, text);
  }
  if (check && old.length) {
    console.error(`${old.join(", ")} do not match data/. Run: bun run build`);
    process.exit(1);
  }
  console.log(
    check
      ? "pages match data/"
      : `wrote ${old.join(", ") || "nothing, all up to date"}`,
  );
}

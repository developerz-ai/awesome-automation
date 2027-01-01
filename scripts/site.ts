// Builds the website into dist/ from data/ and site/. Every link is relative, so it works in a subfolder.
import { cp, rm } from "node:fs/promises";
import { join } from "node:path";
import {
  type Entry,
  facts,
  linkOf,
  loadSections,
  loadStatus,
  loadStopped,
  type Section,
  selfHosted,
  type Status,
  type Stopped,
} from "../src/data.ts";
import { happened } from "./build.ts";

const ROOT = join(import.meta.dir, "..");
const URL_ = "https://developerz-ai.github.io/awesome-automation/";
const TITLE =
  "Awesome Automation: the tool for the job, and which ones stopped";
const ABOUT =
  "Automation tools sorted by the job they do, from workflows and AI agents to invoices and browsers. Checked every week, with replacements for the ones that stopped.";

/** Plain text to HTML: everything is escaped. */
const html = (text: string) => Bun.escapeHTML(text);
/** Safe inside a script element. */
const json = (value: unknown) =>
  JSON.stringify(value).replaceAll("<", "\\u003c");

function card(e: Entry, status: Status): string {
  const tags = [e.licence, ...(selfHosted(e) ? ["host"] : [])].join(" ");
  const changed = status.entries[e.repo ?? ""]?.changed;
  const small = [
    ...facts(e),
    ...(changed ? [`last change ${changed}`] : []),
    ...(e.ours ? ["made by people who keep this list"] : []),
  ];
  return `<article class="entry${e.pick ? " pick" : ""}" data-item="${tags}"><h3><a href="${html(linkOf(e))}">${html(e.name)}</a></h3><p>${html(e.what)}</p>${e.when ? `<p><strong>Pick it when</strong> ${html(e.when)}.</p>` : ""}${e.note ? `<p>${html(e.note)}</p>` : ""}<small>${small.map(html).join(" · ")}</small></article>`;
}

export function page(
  sections: Section[],
  stopped: Stopped[],
  status: Status,
): string {
  const entries = sections.flatMap((s) => s.entries);
  const links = new Map(
    entries.map((e) => [
      e.name,
      `<a href="${html(linkOf(e))}">${html(e.name)}</a>`,
    ]),
  );
  const link = (name: string) => links.get(name) ?? html(name);
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Awesome Automation",
    url: URL_,
    description: ABOUT,
    dateModified: status.checked,
    publisher: {
      "@type": "Organization",
      name: "developerz.ai",
      url: "https://developerz.ai",
    },
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${html(TITLE)}</title>
<meta name="description" content="${html(ABOUT)}">
<link rel="canonical" href="${URL_}">
<meta property="og:type" content="website">
<meta property="og:title" content="${html(TITLE)}">
<meta property="og:description" content="${html(ABOUT)}">
<meta property="og:url" content="${URL_}">
<meta property="og:image" content="${URL_}social.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0c1216">
<link rel="icon" href="./logo.svg">
<link rel="stylesheet" href="./style.css">
<script type="application/ld+json">${json(data)}</script>
<script type="module" src="./app.js"></script>
</head>
<body>
<header class="hero"><div>
<h1>Awesome Automation</h1>
<p>Find the tool for the job, and see which ones have stopped.</p>
<p class="numbers">${entries.length} tools · last check ${html(status.checked)} · kept by <a href="#who">developerz.ai</a> · <a href="https://github.com/developerz-ai/awesome-automation">GitHub</a></p>
</div></header>
<main>
<div class="find"><input id="search" type="search" aria-label="Search the tools" placeholder="What repeats? Try: invoices, browser, cron, flowise …">
<div class="filters"><button type="button" data-filter="open" aria-pressed="false">Fully open source</button><button type="button" data-filter="host" aria-pressed="false">Runs on my machine</button></div></div>
<nav class="sections" aria-label="Sections">${sections.map((s) => `<a href="#${s.id}">${html(s.title)}</a>`).join("")}<a href="#stopped">It stopped</a></nav>
<p id="nothing" hidden>Nothing found. Something missing? <a href="https://github.com/developerz-ai/awesome-automation/issues/new/choose">Suggest it</a>.</p>
${sections.map((s) => `<section data-group="${html(`${s.title} ${s.need}`)}"><h2 id="${s.id}">${html(s.title)}</h2><div class="entries">${s.entries.map((e) => card(e, status)).join("")}</div>${s.see ? `<p class="lead">See also: ${s.see.map(link).join(", ")}.</p>` : ""}</section>`).join("\n")}
<section data-group="stopped"><h2 id="stopped">It stopped, use this instead</h2>
<p class="lead">Old articles still recommend these. Check here before you build on one.</p>
<div class="scroll"><table><thead><tr><th>Stopped</th><th>What happened</th><th>Use instead</th></tr></thead><tbody>
${stopped.map((s) => `<tr data-item="stopped"><td><a href="https://github.com/${html(s.repo)}">${html(s.name)}</a></td><td>${html(happened(s))}</td><td>${s.instead.map(link).join(", ")}</td></tr>`).join("\n")}
</tbody></table></div></section>
</main>
<footer>
<h2 id="who">Who keeps this</h2>
<p>This list is kept by <a href="https://developerz.ai">developerz.ai</a>: AI engineers that plan, write, review and ship code. Every week a job looks at every project. A person decides what gets in.</p>
<p>People who keep this list also work on <a href="https://www.tesote.ai">Tesote AI</a>, AI agents that run on your company's own data, starting with finance, and on <a href="https://developerz-ai.github.io/awesome-bun/">Awesome Bun</a>.</p>
<p>Something missing or wrong? <a href="https://github.com/developerz-ai/awesome-automation/blob/main/CONTRIBUTING.md">Tell us</a>.</p>
</footer>
</body>
</html>
`;
}

if (import.meta.main) {
  const out = join(ROOT, "dist");
  await rm(out, { recursive: true, force: true });
  const built = await Bun.build({
    entrypoints: [join(ROOT, "site/app.ts"), join(ROOT, "site/style.css")],
    outdir: out,
    target: "browser",
    minify: true,
  });
  if (!built.success)
    throw new AggregateError(built.logs, "the site does not build");
  const [sections, stopped, status] = await Promise.all([
    loadSections(),
    loadStopped(),
    loadStatus(),
  ]);
  await Bun.write(join(out, "index.html"), page(sections, stopped, status));
  await Bun.write(
    join(out, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${URL_}</loc><lastmod>${status.checked}</lastmod></url>\n</urlset>\n`,
  );
  await Promise.all([
    cp(join(ROOT, "assets/logo.svg"), join(out, "logo.svg")),
    cp(join(ROOT, "assets/social.png"), join(out, "social.png")),
    cp(join(ROOT, "llms.txt"), join(out, "llms.txt")),
  ]);
  console.log(
    `built dist/ with ${sections.flatMap((s) => s.entries).length} tools`,
  );
}

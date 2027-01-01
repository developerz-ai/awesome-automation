import { describe, expect, test } from "bun:test";
import { attention, next } from "../scripts/health.ts";
import { page } from "../scripts/site.ts";
import {
  type Entry,
  facts,
  loadSections,
  loadStatus,
  loadStopped,
  problems,
  type Section,
  selfHosted,
  type Stopped,
} from "../src/data.ts";

const sections = await loadSections();
const stopped = await loadStopped();
const pick: Entry = {
  name: "Pick",
  repo: "a/pick",
  licence: "open",
  what: "Does a thing.",
  when: "you need it",
  pick: true,
};
const plain: Entry = {
  name: "Other",
  repo: "a/other",
  licence: "open",
  what: "Does a thing.",
};
const one = (...entries: Entry[]): Section[] => [
  { id: "x", title: "X", need: "do x", entries },
];
const dead: Stopped = {
  name: "Old",
  repo: "a/old",
  since: "2024-01",
  why: "archived",
  instead: ["Pick"],
};

describe("the rules", () => {
  test("the list follows them", () =>
    expect(problems(sections, stopped)).toEqual([]));

  test.each<[string, Section[], string]>([
    [
      "praise",
      one(pick, { ...plain, what: "The best tool." }),
      'without "best"',
    ],
    [
      "a second entry for one project",
      one(pick, plain, { ...plain, name: "Pother" }),
      "is in the list twice",
    ],
    [
      "wrong order",
      one(
        pick,
        { ...plain, name: "B", repo: "a/b" },
        { ...plain, name: "A", repo: "a/a" },
      ),
      "out of order",
    ],
    ["ours first", one({ ...pick, ours: true }), "our own project is first"],
    [
      "ours without a mark",
      one(pick, { ...plain, repo: "developerz-ai/x" }),
      "is ours and does not say so",
    ],
    [
      "a closed product with a repository",
      one(pick, { ...plain, licence: "closed" }),
      "closed products have a url",
    ],
    [
      "a link that is not https",
      one(pick, {
        name: "Z",
        url: "http://z.example",
        licence: "closed",
        what: "Does a thing.",
      }),
      "must start with https://",
    ],
    [
      "a pick without a reason",
      one({ ...pick, when: undefined }),
      'a pick needs "when"',
    ],
    [
      "an unknown key",
      one(pick, { ...plain, stars: 5 } as Entry),
      'unknown key "stars"',
    ],
    ["no pick", one(plain), "has 0 picks"],
  ])("refuses %s", (_, list, message) =>
    expect(problems(list, []).join("\n")).toContain(message),
  );

  test("a stopped tool is not in the list, and names one that is", () => {
    expect(problems(one(pick), [dead])).toEqual([]);
    expect(problems(one(pick), [{ ...dead, repo: "a/pick" }]).join()).toContain(
      "is also in the list",
    );
    expect(
      problems(one(pick), [{ ...dead, instead: ["Nobody"] }]).join(),
    ).toContain('"Nobody" is not in the list');
  });

  test("facts say how you can use it", () => {
    expect(facts(plain)).toEqual(["open source"]);
    expect(
      facts({
        ...plain,
        repo: undefined,
        url: "https://x.example",
        licence: "closed",
        free: true,
      }),
    ).toEqual(["closed", "free plan"]);
    expect(selfHosted({ ...plain, hosted: true })).toBe(false);
  });
});

describe("the weekly check", () => {
  test("no answer changes nothing, missing counts up, an answer resets", () => {
    expect(next({ changed: "2026-01-01", missing: 1 }, undefined)).toEqual({
      changed: "2026-01-01",
      missing: 1,
    });
    expect(next({ missing: 1 }, "missing")).toEqual({ missing: 2 });
    expect(
      next({ missing: 1 }, { changed: "2026-12-01", archived: false }),
    ).toEqual({ changed: "2026-12-01" });
  });

  test("a person looks at archived, twice missing and silent projects only", () => {
    const entries = {
      a: { archived: true },
      b: { missing: 1 },
      c: { missing: 2 },
      d: { changed: "2025-12-30" },
      e: { changed: "2026-02-01" },
      f: {},
    };
    expect(
      attention({ checked: "", entries }, "2027-01-01").map(
        (l) => l.split("`")[1],
      ),
    ).toEqual(["a", "c", "d"]);
  });
});

describe("the page", async () => {
  const text = page(sections, stopped, await loadStatus());

  test("has every tool and every stopped one", () => {
    expect(text.match(/<article /g)).toHaveLength(
      sections.flatMap((s) => s.entries).length,
    );
    expect(text.match(/<tr data-item="stopped">/g)).toHaveLength(
      stopped.length,
    );
  });

  test("works in a subfolder, and its inner links have a target", () => {
    expect(text).not.toMatch(/(?:href|src)="\/(?!\/)/);
    const ids = new Set([...text.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
    expect(
      [...text.matchAll(/href="#([^"]+)"/g)]
        .map((m) => m[1])
        .filter((id) => !ids.has(id)),
    ).toEqual([]);
  });

  test("escapes what comes from data", () => {
    const evil = page(
      one({ ...pick, name: "</script><img onerror=x>", what: '"><script>x' }),
      [],
      { checked: "", entries: {} },
    );
    expect(evil).not.toContain("<img onerror");
    expect(evil.match(/<script/g)).toHaveLength(2);
  });
});

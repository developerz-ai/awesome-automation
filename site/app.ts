function need<T extends Element>(selector: string, kind: new () => T): T {
  const found = document.querySelector(selector);
  if (!(found instanceof kind)) throw new Error(`the page has no ${selector}`);
  return found;
}

const search = need("#search", HTMLInputElement);
const nothing = need("#nothing", HTMLParagraphElement);
const buttons = [
  ...document.querySelectorAll<HTMLButtonElement>("button[data-filter]"),
];
const groups = [...document.querySelectorAll<HTMLElement>("[data-group]")];

function filter(): void {
  const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
  const wanted = buttons
    .filter((b) => b.ariaPressed === "true")
    .map((b) => b.dataset.filter ?? "");
  let shown = 0;
  for (const group of groups) {
    let here = 0;
    for (const item of group.querySelectorAll<HTMLElement>("[data-item]")) {
      const text = `${group.dataset.group} ${item.textContent}`.toLowerCase();
      const tags = (item.dataset.item ?? "").split(" ");
      item.hidden =
        !words.every((w) => text.includes(w)) ||
        !wanted.every((w) => tags.includes(w));
      if (!item.hidden) here++;
    }
    group.hidden = here === 0;
    shown += here;
  }
  nothing.hidden = shown > 0;
  const url = new URL(location.href);
  if (search.value) url.searchParams.set("q", search.value);
  else url.searchParams.delete("q");
  history.replaceState(null, "", url);
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    button.ariaPressed = button.ariaPressed === "true" ? "false" : "true";
    filter();
  });
}
search.addEventListener("input", filter);
search.value = new URL(location.href).searchParams.get("q") ?? "";
if (search.value) filter();

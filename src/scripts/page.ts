// Page behaviour: active-section marker in the header nav, mobile menu closing, direction lists collapsed on phones.
// Everything works without this script: anchors, details menus and lists stay usable.

const desktop = window.matchMedia("(min-width: 1024px)");

// Direction subcategory lists: open on desktop (summary hidden), collapsed on phones (one tap to open).
const dirLists = document.querySelectorAll<HTMLDetailsElement>("[data-dir-list]");
const syncDirLists = () => dirLists.forEach((d) => { d.open = desktop.matches; });
syncDirLists();
desktop.addEventListener("change", syncDirLists);

// Mobile menu: close after choosing an anchor or pressing Escape.
const menu = document.querySelector<HTMLDetailsElement>(".mnav");
if (menu) {
  menu.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  });
}

// Active section: a small red step slides under the current nav item (transform only).
const nav = document.querySelector<HTMLElement>(".hdr__nav");
const marker = nav?.querySelector<HTMLElement>(".hdr__marker");
const navLinks = nav ? Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")) : [];
const sections = navLinks
  .map((a) => document.querySelector<HTMLElement>(a.getAttribute("href") || ""))
  .filter((s): s is HTMLElement => !!s);

const moveMarker = (link: HTMLAnchorElement | null) => {
  if (!nav || !marker) return;
  navLinks.forEach((a) => a.removeAttribute("aria-current"));
  if (!link) { marker.classList.remove("is-on"); return; }
  link.setAttribute("aria-current", "true");
  const n = nav.getBoundingClientRect();
  const r = link.getBoundingClientRect();
  marker.style.setProperty("--mx", `${r.left - n.left + 12}px`);
  marker.style.setProperty("--ms", `${Math.max(0.5, (r.width - 24) / 40)}`);
  marker.classList.add("is-on");
};

if (sections.length && "IntersectionObserver" in window) {
  const visible = new Map<Element, boolean>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => visible.set(e.target, e.isIntersecting));
    const current = sections.find((s) => visible.get(s));
    moveMarker(current ? navLinks[sections.indexOf(current)] : null);
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
}

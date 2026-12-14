// Route motion for the homepage (design/concept.md § Движение), one scroll mechanism, no libraries:
//  2. rail progress: the passed part of each section's rail turns red (desktop), plus the bar under the header
//     and the active menu item;
//  3. arrival: a stop "lights up" and its H2 arrives word by word once the heading reaches the lower third;
//  + the mobile call bar after the first screen, hidden at the contacts; the popover menu closes on a link tap.
// Without scripts or with reduced motion everything is visible and the line is fully red (CSS defaults).

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = window.matchMedia("(min-width: 1024px)");

const stops = Array.from(document.querySelectorAll<HTMLElement>(".stop"));
const rails = Array.from(document.querySelectorAll<HTMLElement>(".stop .rail"));
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav__link"));
const bar = document.querySelector<HTMLElement>(".progress__fill");
const callbar = document.querySelector<HTMLElement>(".callbar");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
const menu = document.getElementById("menu");

if (reduce) stops.forEach((s) => s.classList.add("is-arrived"));

let ticking = false;

function update(): void {
  ticking = false;
  const vh = window.innerHeight;
  const doc = document.documentElement;
  const max = doc.scrollHeight - vh;
  if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;

  const probe = vh * 0.66;
  if (desktop.matches && !reduce) {
    for (const rail of rails) {
      const r = rail.getBoundingClientRect();
      const p = r.height > 0 ? Math.min(1, Math.max(0, (probe - r.top) / r.height)) : 0;
      const fill = rail.firstElementChild as HTMLElement | null;
      if (fill) fill.style.transform = `scaleY(${p})`;
    }
  }

  let active = "";
  for (const s of stops) {
    const h = s.querySelector("h2");
    const top = (h ?? s).getBoundingClientRect().top;
    if (top < vh * 0.8) s.classList.add("is-arrived");
    if (s.getBoundingClientRect().top < vh / 3) active = s.id;
  }
  for (const a of navLinks) {
    const on = a.dataset.nav === active;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }

  if (callbar && hero && contacts) {
    const shown = hero.getBoundingClientRect().bottom < 0 && contacts.getBoundingClientRect().top > vh * 0.75;
    callbar.classList.toggle("is-shown", shown);
  }
}

function request(): void {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}

window.addEventListener("scroll", request, { passive: true });
window.addEventListener("resize", request);
desktop.addEventListener("change", () => {
  if (!desktop.matches) rails.forEach((r) => ((r.firstElementChild as HTMLElement).style.transform = ""));
  request();
});
update();

// The menu is a native popover (works without scripts); close it after a link is chosen.
if (menu) {
  menu.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest("a");
    if (link && "hidePopover" in menu) (menu as HTMLElement & { hidePopover(): void }).hidePopover();
  });
}

/* Scroll + pointer state shared by the DOM and the 3D world.
   Read inside useFrame, so scrolling never re-renders React. */

export const SECTION_IDS = ["top", "about", "security", "skills", "projects", "experience", "contact"] as const;

export const world = {
  /** Continuous section position: 0 = hero centred, 1 = about centred, ... */
  t: 0,
  /** Pointer in -1..1 */
  px: 0,
  py: 0,
  /** Per section: scroll positions (viewport centre) where the camera holds on its station. */
  holds: [] as { a: number; b: number }[],
};

export function measureSections() {
  const half = window.innerHeight / 2;
  world.holds = SECTION_IDS.map((id) => {
    const el = document.getElementById(id);
    if (!el) return { a: 0, b: 0 };
    const r = el.getBoundingClientRect();
    const top = r.top + window.scrollY;
    const bottom = top + r.height;
    // Hold on the station while the section fills the screen; fly during the last/first half screen.
    let a = top + half;
    let b = bottom - half;
    if (b < a) a = b = (top + bottom) / 2;
    return { a, b };
  });
}

export function updateT() {
  const h = world.holds;
  if (h.length === 0) return;
  const s = window.scrollY + window.innerHeight / 2;
  for (let i = 0; i < h.length; i++) {
    if (s <= h[i].b) {
      if (s >= h[i].a || i === 0) {
        world.t = i;
        return;
      }
      const prev = h[i - 1].b;
      world.t = i - 1 + (s - prev) / Math.max(1, h[i].a - prev);
      return;
    }
  }
  world.t = h.length - 1;
}

/** How close the camera is to station i: 1 when centred, 0 when a full station away. */
export function focus(i: number) {
  return Math.max(0, 1 - Math.abs(world.t - i));
}

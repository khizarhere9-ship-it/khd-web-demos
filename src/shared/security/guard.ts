/**
 * KH Digital — light client-side inspection deterrents.
 *
 * NOTE: anything that runs in a browser can ultimately be inspected by a
 * determined user. These guards only stop casual right-click "View Source" /
 * DevTools shortcuts; the real protection is the minified + obfuscated
 * production build (see scripts/obfuscate.mjs). Form fields always keep their
 * native context menu so typing/pasting is never blocked.
 */

const isEditable = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
};

export function installSiteGuard(): void {
  if (typeof window === 'undefined') return;

  // 1) Right-click / long-press context menu — blocked outside form fields.
  document.addEventListener(
    'contextmenu',
    (e) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
    },
    { capture: true }
  );

  // 2) DevTools & view-source keyboard shortcuts.
  document.addEventListener(
    'keydown',
    (e) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      // F12 — DevTools
      if (e.key === 'F12') {
        e.preventDefault();
        return;
      }
      // Ctrl/Cmd + Shift + I / J / C / K — DevTools, console, element picker
      if (mod && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key)) {
        e.preventDefault();
        return;
      }
      // Ctrl/Cmd + U — view page source; Ctrl/Cmd + S — save page
      if (mod && !e.shiftKey && (key === 'u' || key === 's')) {
        if (isEditable(e.target) && key === 's') return;
        e.preventDefault();
      }
    },
    { capture: true }
  );

  // 3) Dragging images out of the page (save-image shortcut) — keep links draggable.
  document.addEventListener(
    'dragstart',
    (e) => {
      if (e.target instanceof HTMLImageElement) e.preventDefault();
    },
    { capture: true }
  );

  // 4) Remove any accidentally pasted inline handler? No — nothing to sanitize here.
}

// DealScout category icons — small original line-art SVGs, one per category.
// Each icon is a 24x24 stroke drawing, drawn in the site's own style. No
// images are fetched: these strings are inlined into the page by app.js.

const ICONS = {
  Audio:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',
  Tech:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
  TVs:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M12 18v3"/></svg>',
  Gaming:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 7h11a5 5 0 0 1 4.9 6l-.7 3.2a3 3 0 0 1-5.5 1.3L15 15.5H9l-1.2 2A3 3 0 0 1 2.3 16.2L1.6 13A5 5 0 0 1 6.5 7z"/><path d="M7 10v3M5.5 11.5h3"/><circle cx="16.5" cy="10.5" r=".4" fill="currentColor"/><circle cx="18.5" cy="12.5" r=".4" fill="currentColor"/></svg>',
  Home:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  Kitchen:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v2a8 8 0 0 1-16 0v-2z"/><path d="M8 10V6M12 10V5M16 10V6"/><path d="M9 21h6"/></svg>',
  "Smart Home":
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/><path d="M5.5 12a9 9 0 0 1 13 0M8 15a5.5 5.5 0 0 1 8 0"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
  Tag:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4L12 22 2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.4" fill="currentColor" stroke="none"/></svg>',
};

// Returns the inline SVG for a category, or the generic tag icon.
export function iconFor(category) {
  return ICONS[category] || ICONS.Tag;
}

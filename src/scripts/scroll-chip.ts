// Scroll a chip into view inside its own horizontal row only. Element.scrollIntoView() would
// also scroll the page vertically, which on phones jumped the page down to this section on load.
export function scrollChipIntoRow(btn: HTMLElement, smooth = true) {
  const row = btn.closest<HTMLElement>('.tabs-scroller');
  if (!row || row.scrollWidth <= row.clientWidth + 1) return;
  const rowRect = row.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();
  const left = row.scrollLeft + (btnRect.left - rowRect.left) - (row.clientWidth - btnRect.width) / 2;
  row.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
}

/** Choose the project whose row has crossed the reading line alongside the pinned preview. */
export function choosePreview(rows, media, section, viewport, desktop) {
  const readingLine = desktop
    ? Math.max(viewport * 0.55, Math.min(viewport - 24, media.bottom - 34))
    : Math.min(viewport - 18, Math.max(viewport * 0.63, media.bottom + 58));
  let active = 0;
  for (let i = 1; i < rows.length; i++) {
    if ((rows[i].top + rows[i].bottom) / 2 <= readingLine) active = i;
  }
  if (section.bottom <= viewport - 12 && rows[0].top < (desktop ? 112 : media.bottom + 12)) {
    return rows.length - 1;
  }
  return active;
}

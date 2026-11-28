export const PEPTIDE_PAGE_SIZE = 12;

export function pageWindow<T>(items: readonly T[], requestedPage: number, pageSize = PEPTIDE_PAGE_SIZE) {
  const pages = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.max(0, Math.min(requestedPage, pages - 1));
  const start = page * pageSize;
  return { page, pages, start, visible: items.slice(start, start + pageSize) };
}
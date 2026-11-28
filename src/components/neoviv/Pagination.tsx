import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  if (pages <= 1) return null;
  const changePage = (next: number) => {
    onChange(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <nav aria-label="Profile pages" className="flex items-center justify-center gap-4">
      <Button variant="outline" size="icon" aria-label="Previous page" disabled={page === 0} onClick={() => changePage(page - 1)}>
        <ChevronLeft />
      </Button>
      <span aria-live="polite" className="min-w-24 text-center text-xs tabular-nums text-ink-soft">Page {page + 1} of {pages}</span>
      <Button variant="outline" size="icon" aria-label="Next page" disabled={page >= pages - 1} onClick={() => changePage(page + 1)}>
        <ChevronRight />
      </Button>
    </nav>
  );
}
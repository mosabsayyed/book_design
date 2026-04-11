import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { Button } from "./ui/button";

interface BookNavProps {
  currentPage: number;
  totalPages: number;
  onNext: () => void;
  onPrev: () => void;
}

export function BookNav({ currentPage, totalPages, onNext, onPrev }: BookNavProps) {
  return (
    <div className="absolute -bottom-16 left-0 right-0 flex items-center justify-between">
      <Button
        onClick={onPrev}
        disabled={currentPage === 0}
        variant="outline"
        size="sm"
        className="gap-2"
      >
        <ChevronLeft className="w-4 h-4" />
        Previous
      </Button>
      
      <div className="flex items-center gap-2 text-sm text-neutral-600">
        <BookOpen className="w-4 h-4" />
        <span>
          Page {currentPage + 1} of {totalPages}
        </span>
      </div>
      
      <Button
        onClick={onNext}
        disabled={currentPage === totalPages - 1}
        variant="outline"
        size="sm"
        className="gap-2"
      >
        Next
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
}

import { cn } from "@/lib/utils";
import { SetStateAction } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";

type TablePaginationsProps = {
  row: number;
  setRow: (value: SetStateAction<number>) => void;
  page: number;
  setPage: (value: SetStateAction<number>) => void;
  startPage: number;
  endPage: number;
  totalPage: number;
  totalCount: number;
};

export default function TablePaginations(props: TablePaginationsProps) {
  const goToPage = (next: number) => {
    if (next < 1 || next > props.totalPage || next === props.page) return;
    props.setPage(next);
  };

  return (
    <div className="rounded-2xl bg-white border border-blue-200/80 card-elevated px-4 sm:px-5 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4 w-full">
      <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
        <div className="flex items-center gap-1.5 bg-brand-ice border border-blue-200/80 px-3 py-1 rounded-xl text-xs sm:text-sm font-semibold text-slate-700">
          <span>Show:</span>
          <Select
            value={props.row + ""}
            onValueChange={(e) => {
              props.setRow(+e);
              props.setPage(1);
            }}
          >
            <SelectTrigger className="h-7 border-0 bg-transparent shadow-none focus-visible:outline-none focus-visible:ring-0 gap-1 px-1 text-brand-cobalt font-bold">
              <SelectValue placeholder="6" />
            </SelectTrigger>
            <SelectContent className="min-w-20">
              <SelectItem className="cursor-pointer" value="5">
                5
              </SelectItem>
              <SelectItem className="cursor-pointer" value="6">
                6
              </SelectItem>
              <SelectItem className="cursor-pointer" value="10">
                10
              </SelectItem>
              <SelectItem className="cursor-pointer" value="15">
                15
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <span className="text-xs sm:text-sm text-slate-600 font-medium">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {props.totalCount !== 0 ? (props.page - 1) * props.row + 1 : 0}–
            {props.totalCount < props.page * props.row
              ? props.totalCount
              : props.page * props.row}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-900">
            {props.totalCount}
          </span>{" "}
          items
        </span>
      </div>

      <Pagination className="w-auto mx-0">
        <PaginationContent className="flex flex-wrap items-center justify-center gap-1.5">
          {props.page > 1 ? (
            <PaginationItem>
              <PaginationPrevious
                className="cursor-pointer rounded-xl border border-blue-200/80 bg-white text-slate-700 hover:bg-brand-tint hover:text-brand-cobalt hover:border-brand-cobalt/40 transition"
                onClick={() => goToPage(props.page - 1)}
              />
            </PaginationItem>
          ) : (
            <PaginationItem aria-disabled className="cursor-not-allowed">
              <PaginationPrevious
                className="rounded-xl bg-slate-50 border border-slate-200 text-slate-400 pointer-events-none"
                aria-disabled
              />
            </PaginationItem>
          )}

          <div className="flex items-center gap-1.5">
            {props.startPage > 1 && (
              <>
                <PaginationItem>
                  <PaginationLink
                    onClick={() => goToPage(1)}
                    className={cn(
                      "cursor-pointer h-8 w-8 rounded-xl border text-xs font-semibold transition",
                      1 === props.page
                        ? "bg-brand-cobalt text-white border-brand-cobalt shadow-sm"
                        : "bg-white border-blue-200/80 text-slate-700 hover:bg-brand-tint hover:text-brand-cobalt",
                    )}
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationEllipsis className="h-8 w-7 text-slate-400" />
              </>
            )}

            {Array.from(
              { length: Math.max(0, props.endPage - props.startPage + 1) },
              (_, i) => props.startPage + i,
            ).map((number) => (
              <PaginationItem key={number}>
                <PaginationLink
                  onClick={() => goToPage(number)}
                  className={cn(
                    "cursor-pointer h-8 min-w-8 px-2 rounded-xl border text-xs font-semibold transition",
                    number === props.page
                      ? "bg-brand-cobalt text-white border-brand-cobalt shadow-sm hover:bg-brand-cobalt hover:text-white"
                      : "bg-white border-blue-200/80 text-slate-700 hover:bg-brand-tint hover:text-brand-cobalt",
                  )}
                >
                  {number}
                </PaginationLink>
              </PaginationItem>
            ))}

            {props.endPage < props.totalPage && (
              <>
                <PaginationEllipsis className="h-8 w-7 text-slate-400" />
                <PaginationItem>
                  <PaginationLink
                    onClick={() => goToPage(props.totalPage)}
                    className={cn(
                      "cursor-pointer h-8 min-w-8 px-2 rounded-xl border text-xs font-semibold transition",
                      props.totalPage === props.page
                        ? "bg-brand-cobalt text-white border-brand-cobalt shadow-sm"
                        : "bg-white border-blue-200/80 text-slate-700 hover:bg-brand-tint hover:text-brand-cobalt",
                    )}
                  >
                    {props.totalPage}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}
          </div>

          {props.page < props.totalPage ? (
            <PaginationItem>
              <PaginationNext
                className="cursor-pointer rounded-xl border border-blue-200/80 bg-white text-slate-700 hover:bg-brand-tint hover:text-brand-cobalt hover:border-brand-cobalt/40 transition"
                onClick={() => goToPage(props.page + 1)}
              />
            </PaginationItem>
          ) : (
            <PaginationItem aria-disabled className="cursor-not-allowed">
              <PaginationNext
                className="rounded-xl bg-slate-50 border border-slate-200 text-slate-400 pointer-events-none"
                aria-disabled
              />
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
    </div>
  );
}

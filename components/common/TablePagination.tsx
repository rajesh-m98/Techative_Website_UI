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
  return (
    <>
      <div className="flex flex-row gap-4 items-center flex-grow w-full">
        <div className="flex flex-row border gap-1 items-center px-3 rounded-lg font-inter text-sm font-semibold text-[#3B475B]">
          <span>Show:</span>
          <Select
            value={props.row + ""}
            onValueChange={(e) => {
              props.setRow(+e);
              props.setPage(1);
            }}
          >
            <SelectTrigger className="border-0 shadow-none focus-visible:outline-none focus-visible:ring-0 gap-1 px-0">
              <SelectValue
                placeholder="Select Here"
                className="placeholder:text-[#848b98]"
              />
            </SelectTrigger>
            <SelectContent className="min-w-20">
              <SelectItem className="min-w-full cursor-pointer" value="5">
                5
              </SelectItem>
              <SelectItem className="min-w-full cursor-pointer" value="10">
                10
              </SelectItem>
              <SelectItem className="min-w-full cursor-pointer" value="15">
                15
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <span className="text-xs md:text-sm text-gray-85 font-inter">
          Result:{" "}
          {props.totalCount !== 0 ? (props.page - 1) * props.row + 1 : 0} -{" "}
          {props.totalCount < props.page * props.row
            ? props.totalCount
            : props.page * props.row}{" "}
          of {props.totalCount} items
        </span>
      </div>
      <Pagination className="lg:justify-end">
        <PaginationContent className="cursor-pointer flex flex-col md:flex-row gap-2 lg:gap-4">
          {props.page > 1 ? (
            <PaginationItem>
              <PaginationPrevious
                onClick={() => {
                  if (props.page > 1) {
                    props.setPage((pre) => pre - 1);
                  }
                }}
              />
            </PaginationItem>
          ) : (
            <PaginationItem aria-disabled className="cursor-default">
              <PaginationPrevious
                className="bg-[#FAFBFB] border-[#E6E6E6] !text-[#B5BABE]"
                aria-disabled
              />
            </PaginationItem>
          )}
          <div className="flex flex-row gap-2">
            {props.startPage > 1 && (
              <>
                <PaginationItem className="h-7 w-7">
                  <PaginationLink
                    onClick={() => {
                      props.setPage(1);
                    }}
                    className={cn(
                      "font-inter font-normal text-informationDark h-7 w-7 text-sm",
                      {
                        "border border-gray-980": 1 === props.page,
                      }
                    )}
                  >
                    {1}
                  </PaginationLink>
                </PaginationItem>
                <PaginationEllipsis className="h-7 w-7" />
              </>
            )}
            {Array.from(
              { length: props.endPage - props.startPage + 1 },
              (_, i) => props.startPage + i
            ).map((number, index) => (
              <PaginationItem key={index} className="h-7 w-7">
                <PaginationLink
                  onClick={() => {
                    props.setPage(number);
                  }}
                  className={cn(
                    "font-inter font-normal text-informationDark h-7 w-7 text-sm",
                    {
                      "border border-gray-980": number === props.page,
                      "text-xs w-8": number > 999,
                    }
                  )}
                >
                  {number}
                </PaginationLink>
              </PaginationItem>
            ))}
            {props.endPage < props.totalPage && (
              <>
                <PaginationEllipsis className="h-7 w-7" />
                <PaginationItem className="h-7 w-7">
                  <PaginationLink
                    onClick={() => {
                      props.setPage(props.totalPage);
                    }}
                    className={cn(
                      "font-inter font-normal text-informationDark h-7 w-7 text-sm",
                      {
                        "border border-gray-980":
                          props.totalPage === props.page,
                        "text-xs w-8": props.totalPage > 999,
                      }
                    )}
                  >
                    {props.totalPage}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}
          </div>
          {props.page < props.endPage ? (
            <PaginationItem>
              <PaginationNext
                onClick={() => {
                  if (props.page < props.totalPage) {
                    props.setPage((pre) => pre + 1);
                  }
                }}
              />
            </PaginationItem>
          ) : (
            <PaginationItem aria-disabled className="cursor-default">
              <PaginationNext
                className="bg-[#FAFBFB] border-[#E6E6E6] !text-[#B5BABE]"
                aria-disabled
              />
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
    </>
  );
}

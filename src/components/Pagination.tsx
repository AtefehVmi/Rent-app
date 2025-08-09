import { useEffect, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import NativeSelect from "@mui/material/NativeSelect";
import ChevronRightIcon from "public/icons/chevron-right.svg";
import cn from "@/utils/cn";

interface PaginationProps {
  limit: number;
  offset: number;
  totalCount?: number;
  isDataAvailable: boolean;
  className?: string;
}

const Pagination = ({
  limit,
  offset,
  totalCount,
  isDataAvailable,
  className,
}: PaginationProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [currentLimit, setCurrentLimit] = useState(limit);
  const [currentOffset, setCurrentOffset] = useState(offset);
  const [totalPages, setTotalPages] = useState<number>(1);

  const currentPage = Math.floor(currentOffset / currentLimit) + 1;

  useEffect(() => {
    setTotalPages(Math.ceil((totalCount ?? 0) / currentLimit));
  }, [totalCount, currentLimit]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    setCurrentLimit(Number(params.get("limit") ?? limit));
    setCurrentOffset(Number(params.get("offset") ?? offset));
  }, [searchParams.toString()]);

  const handlePageChange = (newOffset: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("offset", newOffset.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSetLimit = (e: { target: { value: string } }) => {
    const newLimit = Number(e.target.value);
    const params = new URLSearchParams(searchParams.toString());
    params.set("limit", newLimit.toString());
    params.set("offset", "0");
    router.push(`${pathname}?${params.toString()}`);
  };

  const renderPageButtons = () => {
    const buttons = [];

    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(
          <button
            key={i}
            className={
              i === currentPage
                ? "px-2 py-0.5 bg-bgHeader text-primaryBlack rounded-lg"
                : ""
            }
            onClick={() => handlePageChange((i - 1) * currentLimit)}
          >
            {i}
          </button>
        );
      }
    } else {
      if (currentPage <= 2 || currentPage >= totalPages - 1) {
        [1, 2, 3].forEach((i) =>
          buttons.push(
            <button
              key={i}
              className={
                i === currentPage
                  ? "px-2 py-0.5 bg-bgHeader text-primaryBlack rounded-lg"
                  : ""
              }
              onClick={() => handlePageChange((i - 1) * currentLimit)}
            >
              {i}
            </button>
          )
        );
        buttons.push(<div key="ellipsis1">...</div>);
        [totalPages - 2, totalPages - 1, totalPages].forEach((i) =>
          buttons.push(
            <button
              key={i}
              className={
                i === currentPage
                  ? "px-2 py-0.5 bg-bgHeader text-primaryBlack rounded-lg"
                  : ""
              }
              onClick={() => handlePageChange((i - 1) * currentLimit)}
            >
              {i}
            </button>
          )
        );
      } else {
        buttons.push(
          <button
            key={1}
            onClick={() => handlePageChange(0)}
            className="text-sm"
          >
            1
          </button>,
          <div key="ellipsis2">...</div>
        );
        [currentPage - 1, currentPage, currentPage + 1].forEach((i) =>
          buttons.push(
            <button
              key={i}
              className={
                i === currentPage
                  ? "lg:px-3 px-1.5 lg:py-2 py-1 bg-bgHeader rounded-lg"
                  : ""
              }
              onClick={() => handlePageChange((i - 1) * currentLimit)}
            >
              {i}
            </button>
          )
        );
        buttons.push(<div key="ellipsis3">...</div>);
        buttons.push(
          <button
            key={totalPages}
            onClick={() => handlePageChange((totalPages - 1) * currentLimit)}
          >
            {totalPages}
          </button>
        );
      }
    }

    return buttons;
  };

  return (
    <div className={cn("flex flex-row-reverse pb-8 pt-10", className)}>
      <div className="flex items-center gap-12 text-[#B9B9B9]">
        <div className="text-xs">
          <span className="px-2.5">Items per page: </span>
          <NativeSelect
            sx={{
              border: "none",
              backgroundColor: "transparent",
              padding: 0,
              color: "#47413D",
              "& select": {
                padding: "4px 8px",
                color: "#47413D",
                backgroundColor: "transparent",
                appearance: "none",
                WebkitAppearance: "none",
                MozAppearance: "none",
                borderBottom: "1px solid #47413D",
              },
            }}
            value={currentLimit}
            onChange={handleSetLimit}
          >
            {[10, 25, 50, 100].map((rows) => (
              <option key={rows} value={rows}>
                {rows}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="flex gap-3.5 items-center justify-center">
          <button
            className="cursor-pointer"
            onClick={() =>
              handlePageChange(Math.max(currentOffset - currentLimit, 0))
            }
            disabled={currentOffset === 0}
          >
            <ChevronRightIcon className="rotate-180 text-[#B9B9B98A] hover:text-[#B9B9B9]" />
          </button>
          <span className="flex items-center gap-1 text-sm">
            {renderPageButtons()}
          </span>
          <button
            className="cursor-pointer"
            onClick={() =>
              handlePageChange(
                currentOffset + currentLimit >= (totalCount ?? 0)
                  ? currentOffset
                  : currentOffset + currentLimit
              )
            }
            disabled={
              !isDataAvailable ||
              (totalCount !== undefined &&
                currentOffset + currentLimit >= totalCount)
            }
          >
            <ChevronRightIcon className="text-[#B9B9B98A] hover:text-[#B9B9B9]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;

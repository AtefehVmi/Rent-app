"use client";

import React from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
// import NoDataImage from "public/images/no-data.png";
import cn from "@/utils/cn";
import NodataImage from "public/img/no-records.png";
import Image, { StaticImageData } from "next/image";

interface TableProps<T extends object> {
  data: T[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<T, any>[];
  isLoading?: boolean;
  className?: string;
  noDataClassName?: string;
  tableHeight?: string;
  noData?: StaticImageData;
}

const Table = <T extends object>({
  data,
  columns,
  isLoading,
  className,
  noDataClassName,
  tableHeight,
  noData,
}: TableProps<T>) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div
      className={cn(
        "overflow-auto scrollbar-hide table-fixed",
        className,
        tableHeight ?? "h-full"
      )}
    >
      <table className={cn("w-full text-left overflow-x-auto")}>
        <thead className="bg-gray-400 border-b border-gray-600">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="p-3">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td
                colSpan={table.getAllColumns().length}
                className="py-4 px-4 text-center text-white/80 font-medium"
              >
                <span>Loading...</span>
              </td>
            </tr>
          ) : table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-gray-400 rounded-xl overflow-hidden [&>td]:py-3 [&>td]:px-3 mb-2"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={table.getAllColumns().length}>
                <div
                  className={cn(
                    "flex flex-col items-center justify-center text-black my-auto",
                    noDataClassName
                  )}
                >
                  <Image
                    quality={100}
                    src={noData ? noData : NodataImage}
                    alt=""
                  />
                  <p className="mt-3 text-gray-1000 text-base">
                    No records found
                  </p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { useRouter, useSearchParams } from "next/navigation";
import TrashIcon from "public/icons/trash.svg";
import TrashModal from "../Shared/TrashModal";
import { useState } from "react";
import DownloadIcon from "public/icons/download.svg";

const columnHelper = createColumnHelper<any>();

const mockData = [
  {
    code: "TXN1001",
    amount: "$120.00",
    method: "Credit Card",
    status: "Completed",
    date: "2025-07-15",
    user_id: "USR001",
  },
  {
    code: "TXN1002",
    amount: "$65.50",
    method: "Bank Transfer",
    status: "Canceled",
    date: "2025-07-14",
    user_id: "USR002",
  },
  {
    code: "TXN1003",
    amount: "$230.00",
    method: "PayPal",
    status: "On way",
    date: "2025-07-13",
    user_id: "USR003",
  },
  {
    code: "TXN1004",
    amount: "$89.99",
    method: "Cash",
    status: "Completed",
    date: "2025-07-10",
    user_id: "USR004",
  },
  {
    code: "TXN1005",
    amount: "$150.25",
    method: "Credit Card",
    status: "Completed",
    date: "2025-07-08",
    user_id: "USR005",
  },
  {
    code: "TXN1006",
    amount: "$99.99",
    method: "Bank Transfer",
    status: "Canceled",
    date: "2025-07-05",
    user_id: "USR006",
  },
  {
    code: "TXN1007",
    amount: "$45.75",
    method: "PayPal",
    status: "Completed",
    date: "2025-07-03",
    user_id: "USR007",
  },
  {
    code: "TXN1008",
    amount: "$200.00",
    method: "Credit Card",
    status: "On way",
    date: "2025-06-30",
    user_id: "USR008",
  },
  {
    code: "TXN1009",
    amount: "$320.00",
    method: "Cash",
    status: "Completed",
    date: "2025-06-28",
    user_id: "USR009",
  },
  {
    code: "TXN1010",
    amount: "$75.00",
    method: "Bank Transfer",
    status: "Completed",
    date: "2025-06-25",
    user_id: "USR010",
  },
];

const TransactionsTable = ({
  className,
  filterByStatus,
}: {
  className?: String;
  filterByStatus?: string;
}) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 8;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  let filteredData = mockData;

  if (filterByStatus) {
    filteredData = mockData.filter(
      (item) => item.status.toLowerCase() === filterByStatus.toLowerCase()
    );
  }

  const paginatedData = filteredData.slice(offset, offset + limit);

  const columns = [
    columnHelper.accessor("code", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Code
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue() === null ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.accessor("amount", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Amount
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue() === null ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.accessor("method", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Method
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue() === null ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.accessor("status", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Status
        </p>
      ),
      cell: (info) => {
        const value = info.getValue();
        const normalizedValue = value.toLowerCase();

        const successStatuses = ["completed"];
        const dangerStatuses = ["canceled"];
        const infoStatuses = ["on way"];

        return (
          <div
            className={cn(
              "flex items-center w-fit px-2.5 py-1.5 border rounded-lg",
              successStatuses.includes(normalizedValue)
                ? "text-success border-success"
                : dangerStatuses.includes(normalizedValue)
                ? "text-danger border-danger"
                : infoStatuses.includes(normalizedValue)
                ? "text-info border-info"
                : "text-black border-black"
            )}
          >
            <p className="text-sm">
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </p>
          </div>
        );
      },
    }),
    columnHelper.accessor("date", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Date
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => null,
      cell: ({ row }) => {
        function downloadRowData(rowData: object, fileName: string) {
          const dataStr = JSON.stringify(rowData, null, 2);
          const blob = new Blob([dataStr], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `Vanmanoo_transaction.txt`;
          link.click();
          URL.revokeObjectURL(url);
        }

        return (
          <div className="flex items-center gap-3">
            <button
              onClick={() => downloadRowData(row.original, row.original.code)}
              className="cursor-pointer"
              aria-label="Download row"
            >
              <DownloadIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <button onClick={() => setOpen(true)} className="cursor-pointer">
              <TrashIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <TrashModal
              open={open}
              onClose={() => setOpen(false)}
              title="User"
            />
          </div>
        );
      },
    }),
  ];

  return (
    <div className={cn(className)}>
      <Table
        noDataClassName="h-[486px]"
        className="mt-5"
        data={paginatedData}
        columns={columns}
      />
      <Pagination
        totalCount={mockData.length}
        limit={limit}
        offset={offset}
        isDataAvailable={mockData?.length >= limit}
      />
    </div>
  );
};
export default TransactionsTable;

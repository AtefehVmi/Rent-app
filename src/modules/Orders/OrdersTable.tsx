"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { useRouter, useSearchParams } from "next/navigation";
import EyeIcon from "public/icons/eye.svg";
import TrashIcon from "public/icons/trash.svg";
import TrashModal from "../Shared/TrashModal";
import { useState } from "react";

const columnHelper = createColumnHelper<any>();

const mockData = [
  {
    order_id: "ORD-1001",
    status: "completed",
    timestamp: "2025-07-18 12:45",
    id_rate: "user123_driver456",
  },
  {
    order_id: "ORD-1002",
    status: "pending",
    timestamp: "2025-07-18 13:10",
    id_rate: "user234_driver567",
  },
  {
    order_id: "ORD-1003",
    status: "canceled",
    timestamp: "2025-07-18 14:05",
    id_rate: "user345_driver678",
  },
  {
    order_id: "ORD-1004",
    status: "on Way",
    timestamp: "2025-07-18 15:30",
    id_rate: "user456_driver789",
  },
  {
    order_id: null,
    status: "completed",
    timestamp: "2025-07-18 16:00",
    id_rate: "user567_driver890",
  },
];

const OrdersTable = ({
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
    columnHelper.accessor("order_id", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Order ID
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
          Status Badge
        </p>
      ),
      cell: (info) => {
        const value =
          info.getValue().charAt(0).toUpperCase() + info.getValue().slice(1);

        const successStatuses = ["Completed"];
        const dangerStatuses = ["Canceled"];
        const infoStatuses = ["On Way"];

        return (
          <div
            className={cn(
              "flex items-center w-fit px-2.5 py-1.5 border rounded-lg",
              successStatuses.includes(value)
                ? "text-success border-success"
                : dangerStatuses.includes(value)
                ? "text-danger border-danger"
                : infoStatuses.includes(value)
                ? "text-info border-info"
                : "text-black border-black"
            )}
          >
            <p className="text-sm">{value || "null"}</p>
          </div>
        );
      },
    }),
    columnHelper.accessor("timestamp", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Timestamps(pickup, completion)
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
        </div>
      ),
    }),
    columnHelper.accessor("id_rate", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          User and Driver ID(vehicle and rate)
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue().charAt(0).toUpperCase() + info.getValue().slice(1)}
          </p>
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => null,
      cell: ({ row }) => {
        const orderId = row.original.order_id;

        return (
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push(`/orders/${orderId}`)}
              className="cursor-pointer"
              aria-label="View details"
            >
              <EyeIcon className="text-gray-700 hover:text-gray-1000" />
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
export default OrdersTable;

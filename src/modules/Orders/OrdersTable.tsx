"use client";

import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import EyeIcon from "public/icons/eye.svg";
import TrashIcon from "public/icons/trash.svg";

const columnHelper = createColumnHelper<any>();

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

      return (
        <div
          className={cn(
            "flex items-center w-fit gap-1",
            successStatuses.includes(value)
              ? "text-success"
              : dangerStatuses.includes(value)
              ? "text-danger"
              : "text-black"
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
      const rowData = row.original;

      return (
        <div className="flex items-center gap-3">
          <button className="cursor-pointer" aria-label="View details">
            <EyeIcon />
          </button>

          <button className="cursor-pointer">
            <TrashIcon />
          </button>
        </div>
      );
    },
  }),
];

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
    status: "completed",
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

const OrdersTable = ({ className }: { className?: String }) => {
  return (
    <div className={cn(className)}>
      <Table className="mt-5" data={mockData} columns={columns} />
    </div>
  );
};
export default OrdersTable;

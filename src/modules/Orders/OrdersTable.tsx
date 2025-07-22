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
    origin: "123 Main St, City A",
    destination: "456 Elm St, City B",
  },
  {
    order_id: "ORD-1002",
    status: "pending",
    timestamp: "2025-07-18 13:10",
    id_rate: "user234_driver567",
    origin: "789 Oak Ave, City C",
    destination: "321 Pine Rd, City D",
  },
  {
    order_id: "ORD-1003",
    status: "canceled",
    timestamp: "2025-07-18 14:05",
    id_rate: "user345_driver678",
    origin: "555 Cedar Blvd, City E",
    destination: "777 Birch Ln, City F",
  },
  {
    order_id: "ORD-1004",
    status: "on way",
    timestamp: "2025-07-18 15:30",
    id_rate: "user456_driver789",
    origin: "888 Spruce St, City G",
    destination: "999 Maple Dr, City H",
  },
  {
    order_id: null,
    status: "completed",
    timestamp: "2025-07-18 16:00",
    id_rate: "user567_driver890",
    origin: "222 Palm Ct, City I",
    destination: "333 Redwood Ave, City J",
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
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 8;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  let filteredData = mockData;

  if (filterByStatus) {
    filteredData = mockData.filter(
      (item) => item.status.toLowerCase() === filterByStatus.toLowerCase()
    );
  }

  const paginatedData = filteredData.slice(offset, offset + limit);

  const handleDeleteClick = (orderId: string | null) => {
    setSelectedOrderId(orderId);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedOrderId(null);
  };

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
    columnHelper.accessor("origin", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Origin Address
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
    columnHelper.accessor("destination", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Destination Address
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
    columnHelper.accessor("timestamp", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Order Start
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
          User and Driver ID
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
    ...(filterByStatus?.toLowerCase() !== "on way"
      ? [
          columnHelper.accessor("status", {
            header: () => (
              <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
                Status Badge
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
        ]
      : []),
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

            <button
              onClick={() => handleDeleteClick(orderId)}
              className="cursor-pointer"
            >
              <TrashIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <TrashModal
              open={open && selectedOrderId == orderId}
              onClose={closeModal}
              title="Order"
            />
          </div>
        );
      },
    }),
  ];

  return (
    <div className={cn(className)}>
      <Table
        noDataClassName="h-[432px] md:h-[486px]"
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

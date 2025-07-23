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
    order_id: "ORD1001",
    origin: "123 Main St, Springfield",
    destination: "456 Oak Ave, Shelbyville",
    timestamp: "2025-07-21 09:30 AM",
    user: "alice",
    driver: "bob",
    status: "Completed",
  },
  {
    order_id: "ORD1002",
    origin: "789 Elm St, Capital City",
    destination: "321 Pine St, Springfield",
    timestamp: "2025-07-20 01:15 PM",
    user: "charlie",
    driver: "diana",
    status: "Canceled",
  },
  {
    order_id: "ORD1003",
    origin: "1600 Pennsylvania Ave, DC",
    destination: "742 Evergreen Terrace, Springfield",
    timestamp: "2025-07-19 05:45 PM",
    user: "eve",
    driver: "frank",
    status: "On way",
  },
  {
    order_id: "ORD1004",
    origin: "10 Downing St, London",
    destination: "221B Baker St, London",
    timestamp: "2025-07-18 11:00 AM",
    user: "grace",
    driver: "hank",
    status: "Completed",
  },
  {
    order_id: "ORD1005",
    origin: "Empire State Building, NY",
    destination: "Statue of Liberty, NY",
    timestamp: "2025-07-17 02:30 PM",
    user: "ian",
    driver: "jill",
    status: "Completed",
  },
  {
    order_id: "ORD1006",
    origin: "Wall St, NY",
    destination: "Times Square, NY",
    timestamp: "2025-07-16 10:00 AM",
    user: "kate",
    driver: "leo",
    status: "Canceled",
  },
  {
    order_id: "ORD1007",
    origin: "Hollywood Blvd, LA",
    destination: "Santa Monica Pier, LA",
    timestamp: "2025-07-15 03:15 PM",
    user: "mia",
    driver: "nathan",
    status: "On way",
  },
  {
    order_id: "ORD1008",
    origin: "Golden Gate Bridge, SF",
    destination: "Pier 39, SF",
    timestamp: "2025-07-14 04:00 PM",
    user: "oliver",
    driver: "pam",
    status: "Completed",
  },
  {
    order_id: "ORD1009",
    origin: "Broadway, NY",
    destination: "Central Park, NY",
    timestamp: "2025-07-13 12:45 PM",
    user: "quinn",
    driver: "rachel",
    status: "Completed",
  },
  {
    order_id: "ORD1010",
    origin: "Lake Shore Dr, Chicago",
    destination: "Magnificent Mile, Chicago",
    timestamp: "2025-07-12 08:30 AM",
    user: "steve",
    driver: "tina",
    status: "Canceled",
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
    columnHelper.accessor("user", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          User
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
    columnHelper.accessor("driver", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Driver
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

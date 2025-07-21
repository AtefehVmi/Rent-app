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
import DotsMenu from "public/icons/menu-dots.svg";

const columnHelper = createColumnHelper<any>();

const mockData = [
  {
    shipment: "SHP-1001",
    destination: "New York",
    origin: "Los Angeles",
    client: "Acme Corp",
    driver: "John Doe",
    status: "completed",
    user_id: "USR001",
  },
  {
    shipment: "SHP-1002",
    destination: "Chicago",
    origin: "Houston",
    client: "Globex Inc",
    driver: "Jane Smith",
    status: "on way",
    user_id: "USR002",
  },
  {
    shipment: "SHP-1003",
    destination: "Seattle",
    origin: "San Francisco",
    client: "Umbrella Corp",
    driver: "Michael Lee",
    status: "canceled",
    user_id: "USR003",
  },
  {
    shipment: "SHP-1004",
    destination: "Miami",
    origin: "Atlanta",
    client: "Soylent Co",
    driver: "Lucy Hale",
    status: "completed",
    user_id: "USR004",
  },
  {
    shipment: "SHP-1005",
    destination: "Denver",
    origin: "Phoenix",
    client: "Initech",
    driver: "Kevin Wong",
    status: "on way",
    user_id: "USR005",
  },
  {
    shipment: "SHP-1006",
    destination: "Dallas",
    origin: "Boston",
    client: "Hooli",
    driver: "Anna Kim",
    status: "canceled",
    user_id: "USR006",
  },
  {
    shipment: "SHP-1007",
    destination: "Portland",
    origin: "San Diego",
    client: "Vehement Capital",
    driver: "Tom Richards",
    status: "on way",
    user_id: "USR007",
  },
  {
    shipment: "SHP-1008",
    destination: "Las Vegas",
    origin: "Salt Lake City",
    client: "Massive Dynamic",
    driver: "Emily Black",
    status: "completed",
    user_id: "USR008",
  },
  {
    shipment: "SHP-1009",
    destination: "Detroit",
    origin: "Cleveland",
    client: "Stark Industries",
    driver: "Steve Holmes",
    status: "canceled",
    user_id: "USR009",
  },
  {
    shipment: "SHP-1010",
    destination: "Baltimore",
    origin: "Philadelphia",
    client: "Wayne Enterprises",
    driver: "Nina Chan",
    status: "on way",
    user_id: "USR010",
  },
];

const UserOrdersTable = ({
  className,
  filterByStatus,
}: {
  className?: String;
  filterByStatus?: string;
}) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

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
    columnHelper.accessor("shipment", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Shipment number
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
          Destination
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
          Origin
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
    columnHelper.accessor("client", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Client
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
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
          <p className="text-sm text-black">{info.getValue()}</p>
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
    columnHelper.display({
      id: "actions",
      header: () => null,
      cell: ({ row }) => {
        const userId = row.original.user_id;

        return (
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push(`/users/${userId}`)}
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
export default UserOrdersTable;

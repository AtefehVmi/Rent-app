"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { useSearchParams } from "next/navigation";
import NoDataImage from "public/img/no-driver.png";

const columnHelper = createColumnHelper<any>();

const mockData = [
  {
    shipment: "SHP1001",
    destination: "Los Angeles, CA",
    origin: "San Francisco, CA",
    client: "Amazon Logistics",
    driver: "DRV001",
    status: "completed",
  },
  {
    shipment: "SHP1002",
    destination: "Dallas, TX",
    origin: "Houston, TX",
    client: "Walmart Freight",
    driver: "DRV002",
    status: "on way",
  },
  {
    shipment: "SHP1003",
    destination: "New York, NY",
    origin: "Philadelphia, PA",
    client: "Target Distribution",
    driver: "DRV003",
    status: "canceled",
  },
  {
    shipment: "SHP1004",
    destination: "Seattle, WA",
    origin: "Portland, OR",
    client: "Best Buy Logistics",
    driver: "DRV004",
    status: "scheduled",
  },
  {
    shipment: "SHP1005",
    destination: "Chicago, IL",
    origin: "Indianapolis, IN",
    client: "FedEx Ground",
    driver: "DRV005",
    status: "completed",
  },
  {
    shipment: "SHP1006",
    destination: "Atlanta, GA",
    origin: "Charlotte, NC",
    client: "UPS Supply Chain",
    driver: "DRV006",
    status: "on way",
  },
  {
    shipment: "SHP1007",
    destination: "Miami, FL",
    origin: "Orlando, FL",
    client: "DHL Express",
    driver: "DRV007",
    status: "canceled",
  },
  {
    shipment: "SHP1008",
    destination: "Denver, CO",
    origin: "Salt Lake City, UT",
    client: "Costco Transport",
    driver: "DRV008",
    status: "scheduled",
  },
];

const DriverOrdersTable = ({
  className,
  filterByStatus,
}: {
  className?: String;
  filterByStatus?: string;
}) => {
  const params = useSearchParams();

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
          <p className="text-sm text-black">
            {info.getValue() === null ? "-" : info.getValue()}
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
  ];

  return (
    <div className={cn(className)}>
      <Table
        noData={NoDataImage}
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
export default DriverOrdersTable;

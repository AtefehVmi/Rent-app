"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { useSearchParams } from "next/navigation";

const columnHelper = createColumnHelper<any>();

const mockData = [
  {
    shipment_id: "SHP001",
    destination: "Berlin, Germany",
    origin: "Hamburg, Germany",
    client: "LogiCorp",
    driver: "John Doe",
    status: "completed",
  },
  {
    shipment_id: "SHP002",
    destination: "Paris, France",
    origin: "Lyon, France",
    client: "TransFrance",
    driver: "Alice Dupont",
    status: "on way",
  },
  {
    shipment_id: "SHP003",
    destination: "Rome, Italy",
    origin: "Milan, Italy",
    client: "FastTrack",
    driver: "Marco Rossi",
    status: "canceled",
  },
  {
    shipment_id: "SHP004",
    destination: "Vienna, Austria",
    origin: "Salzburg, Austria",
    client: "EuroHaul",
    driver: "Lukas Gruber",
    status: "on way",
  },
  {
    shipment_id: "SHP005",
    destination: "Amsterdam, Netherlands",
    origin: "Rotterdam, Netherlands",
    client: "DutchTrans",
    driver: "Emma Jansen",
    status: "completed",
  },
  {
    shipment_id: "SHP006",
    destination: "Madrid, Spain",
    origin: "Barcelona, Spain",
    client: "IberiaLog",
    driver: "Carlos Lopez",
    status: "on way",
  },
  {
    shipment_id: "SHP007",
    destination: "Warsaw, Poland",
    origin: "Krakow, Poland",
    client: "PolMove",
    driver: "Anna Kowalski",
    status: "canceled",
  },
  {
    shipment_id: "SHP008",
    destination: "Brussels, Belgium",
    origin: "Antwerp, Belgium",
    client: "BeTrans",
    driver: "Tom Janssens",
    status: "completed",
  },
  {
    shipment_id: "SHP009",
    destination: "Oslo, Norway",
    origin: "Bergen, Norway",
    client: "NordicMove",
    driver: "Ingrid Nilsen",
    status: "on way",
  },
  {
    shipment_id: "SHP010",
    destination: "Zurich, Switzerland",
    origin: "Geneva, Switzerland",
    client: "AlpineLogistics",
    driver: "Felix Meier",
    status: "completed",
  },
];

const CompanyDriverTable = ({ className }: { className?: String }) => {
  const params = useSearchParams();
  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 8;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const paginatedData = mockData.slice(offset, offset + limit);

  const columns = [
    columnHelper.accessor("shipment_id", {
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
        const value =
          info.getValue().charAt(0).toUpperCase() + info.getValue().slice(1);

        const successStatuses = ["Completed"];
        const dangerStatuses = ["Canceled"];
        const infoStatuses = ["On way"];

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
export default CompanyDriverTable;

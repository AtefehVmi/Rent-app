"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import { QUERY_KEYS } from "@/constants/keys";
import { getDriverOrders } from "@/services/api/driver";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { createColumnHelper } from "@tanstack/react-table";
import { usePathname, useSearchParams } from "next/navigation";

const columnHelper = createColumnHelper<any>();

const CompanyDriverTable = ({ className }: { className?: String }) => {
  const params = useSearchParams();
  const pathname = usePathname();

  const id = pathname.split("/").pop();
  const driverId = Number(id);

  const page_size = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const page = params.get("offset") ? parseInt(params.get("offset")!) : 1;

  const { data: driverOrders } = useQuery({
    queryKey: [...QUERY_KEYS.DRIVER_ORDERS, page, page_size],
    queryFn: () =>
      getDriverOrders(driverId, { page: page, page_size: page_size }),
  });

  const columns = [
    columnHelper.accessor("id", {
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
    columnHelper.accessor("destination_name", {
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
    columnHelper.accessor("origin_name", {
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
    columnHelper.accessor("customer", {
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
        data={driverOrders?.items ?? []}
        columns={columns}
      />
      <Pagination
        totalCount={driverOrders?.count}
        limit={page_size}
        offset={page}
        isDataAvailable={(driverOrders?.items?.length ?? 0) >= page_size}
      />
    </div>
  );
};
export default CompanyDriverTable;

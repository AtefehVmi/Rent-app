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

const OrdersTable = ({
  className,
  filterByStatus,
  data,
  isLoading,
}: {
  className?: String;
  filterByStatus?: string;
  data: any;
  isLoading?: boolean;
}) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  console.log(data);

  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 8;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  // let filteredData = data;

  // if (filterByStatus) {
  //   filteredData = data?.filter(
  //     (item: any) => item.status.toLowerCase() === filterByStatus.toLowerCase()
  //   );
  // }

  // const paginatedData = filteredData?.slice(offset, offset + limit);

  const handleDeleteClick = (orderId: string | null) => {
    setSelectedOrderId(orderId);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedOrderId(null);
  };

  const columns = [
    columnHelper.accessor("id", {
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
    columnHelper.accessor("origin_name", {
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
    columnHelper.accessor("destination_name", {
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
    columnHelper.accessor("started_at", {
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
    columnHelper.accessor("customer", {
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
    ...(filterByStatus !== "ON_HOLD"
      ? [
          columnHelper.accessor("status", {
            header: () => (
              <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
                Status
              </p>
            ),
            cell: (info) => {
              const value = info.getValue();
              const normalizedValue = value.toLowerCase();

              const successStatuses = ["COMPLETED"];
              const dangerStatuses = ["CANCELED"];
              const infoStatuses = ["ON_HOLD"];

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
        const orderId = row.original.id;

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
        data={data ?? []}
        columns={columns}
        isLoading={isLoading}
      />
      <Pagination
        totalCount={data?.length}
        limit={limit}
        offset={offset}
        isDataAvailable={data?.length >= limit}
      />
    </div>
  );
};
export default OrdersTable;

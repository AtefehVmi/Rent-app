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
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrdersList } from "@/services/api/order";

const columnHelper = createColumnHelper<any>();

const ActiveOrdersTable = ({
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

  const page_size = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const page = params.get("offset") ? parseInt(params.get("offset")!) : 1;

  const { data: orders, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, page, page_size, filterByStatus],
    queryFn: () => getOrdersList({ page, page_size }),
    select: (data) => {
      if (filterByStatus === "ON_HOLD") {
        const filteredItems = data.items.filter(
          (item) => item.status === "ON_HOLD"
        );
        return {
          ...data,
          items: filteredItems,
          count: filteredItems.length,
        };
      }
      return data;
    },
  });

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
          </div>
        );
      },
    }),
  ];

  return (
    <div className={cn(className, "rounded-xl border border-primary-50")}>
      <p className="pt-4 px-4 pb-3 text-black text-base font-medium">
        Active Orders
      </p>

      <Table
        noDataClassName="h-[432px] md:h-[300px]"
        data={orders?.items ?? []}
        columns={columns}
        isLoading={isLoading}
      />
      <Pagination
        className="px-3"
        totalCount={orders?.count}
        limit={page_size}
        offset={page}
        isDataAvailable={(orders?.items?.length ?? 0) >= page_size}
      />
    </div>
  );
};
export default ActiveOrdersTable;

"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import EyeIcon from "public/icons/eye.svg";
import TrashIcon from "public/icons/trash.svg";
import TrashModal from "../Shared/TrashModal";
import { useState } from "react";
import DotsMenu from "public/icons/menu-dots.svg";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUserDetails } from "@/services/api/user";

const columnHelper = createColumnHelper<any>();

const UserOrdersTable = ({
  className,
  filterByStatus,
}: {
  className?: String;
  filterByStatus?: string;
}) => {
  const params = useSearchParams();
  const router = useRouter();

  const pathname = usePathname();
  const id = pathname.split("/").pop();
  const userId = Number(id);

  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

  const page_size = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const page = params.get("offset") ? parseInt(params.get("offset")!) : 1;

  const { data: user, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USERS, userId, page, page_size],
    queryFn: () => getUserDetails(userId),
  });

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
        data={[]}
        columns={columns}
      />
      <Pagination
        totalCount={0}
        limit={page_size}
        offset={page}
        isDataAvailable={0 >= page_size}
      />
    </div>
  );
};
export default UserOrdersTable;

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
import BurgerMenu from "../Shared/BurgerMenu";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUserList } from "@/services/api/user";

const columnHelper = createColumnHelper<any>();

const EmployeeTable = ({
  className,
  filterByStatus,
}: {
  className?: String;
  filterByStatus?: string;
}) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const page_size = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const page = params.get("offset") ? parseInt(params.get("offset")!) : 1;

  const data = [];

  const handleDeleteClick = (orderId: string | null) => {
    setSelectedUserId(orderId);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedUserId(null);
  };

  const columns = [
    columnHelper.accessor("id", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Code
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
    columnHelper.accessor("name", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Name
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue() === null || "" ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.accessor("lastname", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Last name
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue() === null || "" ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.accessor("email", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Email
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue() === null || "" ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.accessor("phone_number", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Phone number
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
    columnHelper.accessor("position", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Position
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
        const employeeId = row.original.id;

        return (
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push(`/employees/${employeeId}`)}
              className="cursor-pointer"
              aria-label="View details"
            >
              <EyeIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <BurgerMenu
              link={`/employees/${employeeId}?tab=orders`}
              userId={employeeId}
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
        // isLoading={isLoading}
      />
      <Pagination
        totalCount={0}
        limit={page_size}
        offset={page}
        isDataAvailable={1 >= page_size}
      />
    </div>
  );
};
export default EmployeeTable;

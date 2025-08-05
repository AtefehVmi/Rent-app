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
import { getUsers } from "@/services/api/user";

const columnHelper = createColumnHelper<any>();

const UsersTable = ({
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

  const { data: users, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USERS,
    queryFn: () => getUsers({ page: page, page_size: page_size }),
  });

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
          User ID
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
    columnHelper.accessor("username", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Username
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
    columnHelper.accessor("phone_number", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Phonenumber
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

            <button
              onClick={() => handleDeleteClick(userId)}
              className="cursor-pointer"
            >
              <TrashIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <BurgerMenu link={`/users/${userId}?tab=orders`} userId={userId} />

            <TrashModal
              open={open && selectedUserId == userId}
              onClose={closeModal}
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
        data={users?.items ?? []}
        columns={columns}
        isLoading={isLoading}
      />
      <Pagination
        totalCount={users?.count}
        limit={page_size}
        offset={page}
        isDataAvailable={(users?.items?.length ?? 0) >= page_size}
      />
    </div>
  );
};
export default UsersTable;

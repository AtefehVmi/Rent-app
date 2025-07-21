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
    user_id: "USR001",
    username: "john_doe",
    phone: "+1234567890",
    email: "john@example.com",
    status: "active",
    order_id: "ORD001",
  },
  {
    user_id: "USR002",
    username: "jane_smith",
    phone: "+1987654321",
    email: "jane@example.com",
    status: "banned",
    order_id: "ORD002",
  },
  {
    user_id: "USR003",
    username: "michael_j",
    phone: "+1122334455",
    email: "michael@example.com",
    status: "inactive",
    order_id: "ORD003",
  },
  {
    user_id: "USR004",
    username: "lucy_hale",
    phone: "+1222333444",
    email: "lucy@example.com",
    status: "active",
    order_id: "ORD004",
  },
  {
    user_id: "USR005",
    username: "kevin_w",
    phone: "+1444555666",
    email: "kevin@example.com",
    status: "banned",
    order_id: "ORD005",
  },
  {
    user_id: "USR006",
    username: "anna_k",
    phone: "+1555666777",
    email: "anna@example.com",
    status: "inactive",
    order_id: "ORD006",
  },
  {
    user_id: "USR007",
    username: "tom_r",
    phone: "+1666777888",
    email: "tom@example.com",
    status: "active",
    order_id: "ORD007",
  },
  {
    user_id: "USR008",
    username: "emily_bl",
    phone: "+1777888999",
    email: "emily@example.com",
    status: "active",
    order_id: "ORD008",
  },
  {
    user_id: "USR009",
    username: "steve_h",
    phone: "+1888999000",
    email: "steve@example.com",
    status: "banned",
    order_id: "ORD009",
  },
  {
    user_id: "USR010",
    username: "nina_c",
    phone: "+1999000111",
    email: "nina@example.com",
    status: "inactive",
    order_id: "ORD010",
  },
];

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
    setSelectedUserId(orderId);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedUserId(null);
  };

  const columns = [
    columnHelper.accessor("user_id", {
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
    columnHelper.accessor("phone", {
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
          <p className="text-sm text-black">{info.getValue()}</p>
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

            <button className="cursor-pointer">
              <DotsMenu className="text-gray-700 hover:text-gray-1000" />
            </button>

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
export default UsersTable;

"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { useRouter, useSearchParams } from "next/navigation";
import { JSX, useState } from "react";
import EyeIcon from "public/icons/eye.svg";
import TrashIcon from "public/icons/trash.svg";
import GoldMemberIcon from "public/icons/diamonds.svg";
import BusinessMemberIcon from "public/icons/badge.svg";
import BasicMemberIcon from "public/icons/layers.svg";
import NoDataImage from "public/img/no-driver.png";
import TrashModal from "../Shared/TrashModal";
import BurgerMenu from "../Shared/BurgerMenu";
import { Driver } from "@/schema/driverSchema";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getDrivers } from "@/services/api/driver";

const columnHelper = createColumnHelper<any>();

const DriverTable = ({
  className,
  filterByStatus = false,
}: {
  className?: String;
  filterByStatus?: boolean;
}) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

  const page_size = params.get("limit") ? parseInt(params.get("limit")!) : 8;
  const page = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const { data: drivers, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.DRIVERS, page, page_size, filterByStatus],
    queryFn: () => getDrivers({ page, page_size }),
    select: (data) => {
      if (!filterByStatus) return data;
      const filteredItems = data.items.filter((driver) => driver?.is_online);
      return {
        ...data,
        items: filteredItems,
        count: filteredItems.length,
      };
    },
  });

  const handleDeleteClick = (orderId: string | null) => {
    setSelectedCompanyId(orderId);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedCompanyId(null);
  };

  const columns = [
    columnHelper.accessor("id", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Driver ID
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
    columnHelper.accessor("is_online", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Status
        </p>
      ),
      cell: (info) => {
        const isOnline = info.getValue();
        const value = isOnline ? "Online" : "Offline";

        return (
          <div
            className={cn(
              "flex items-center w-fit px-2.5 py-1.5 border rounded-lg",
              isOnline
                ? "text-success border-success"
                : "text-danger border-danger"
            )}
          >
            <p className="text-sm">{value}</p>
          </div>
        );
      },
    }),
    columnHelper.accessor("company", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Company Name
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
    columnHelper.accessor("current_vehicle", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Vehicle(model-year-color)
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
        </div>
      ),
    }),
    columnHelper.accessor((row) => row.user.email, {
      id: "email",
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
    columnHelper.accessor((row) => row.user.phone_number, {
      id: "phone_number",
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Phone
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
        const driverId = row.original.id;

        return (
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push(`/drivers/${driverId}`)}
              className="cursor-pointer"
              aria-label="View details"
            >
              <EyeIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <button
              onClick={() => handleDeleteClick(driverId)}
              className="cursor-pointer"
            >
              <TrashIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <BurgerMenu
              link={`/drivers/${driverId}?tab=orders`}
              userId={driverId}
            />

            <TrashModal
              open={open && selectedCompanyId == driverId}
              onClose={closeModal}
              title="Driver"
            />
          </div>
        );
      },
    }),
  ];

  return (
    <div className={cn(className)}>
      <Table
        isLoading={isLoading}
        noData={NoDataImage}
        noDataClassName="h-[486px]"
        className="mt-5"
        data={drivers?.items ?? []}
        columns={columns}
      />
      <Pagination
        totalCount={drivers?.count}
        limit={page_size}
        offset={page}
        isDataAvailable={(drivers?.items?.length ?? 0) >= page_size}
      />
    </div>
  );
};
export default DriverTable;

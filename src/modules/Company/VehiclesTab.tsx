"use client";

import Table from "@/components/Table";
import Heading from "../Shared/Heading";
import { createColumnHelper } from "@tanstack/react-table";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import EyeIcon from "public/icons/eye.svg";
import TrashIcon from "public/icons/trash.svg";
import cn from "@/utils/cn";
import Pagination from "@/components/Pagination";
import GoldMemberIcon from "public/icons/diamonds.svg";
import BusinessMemberIcon from "public/icons/badge.svg";
import BasicMemberIcon from "public/icons/layers.svg";
import { JSX, useState } from "react";
import TrashModal from "../Shared/TrashModal";
import DotsIcon from "public/icons/menu-dots.svg";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getCompanyVehicles } from "@/services/api/company";

const columnHelper = createColumnHelper<any>();

const VehiclesTab = () => {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

  const id = pathname.split("/").pop();
  const companyId = Number(id);

  const page_size = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const page = params.get("offset") ? parseInt(params.get("offset")!) : 1;

  const { data: vehicles, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.VEHICLES, page_size, page],
    queryFn: () =>
      getCompanyVehicles(companyId, { page: page, page_size: page_size }),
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
    columnHelper.accessor("plate_number", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Plate number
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
    columnHelper.accessor("model", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Model
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
        </div>
      ),
    }),
    columnHelper.accessor("brand", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Brand
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
        </div>
      ),
    }),
    columnHelper.accessor("year", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Date added
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
        </div>
      ),
    }),
    columnHelper.accessor("is_active", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          State
        </p>
      ),
      cell: (info) => {
        const isActive = info.getValue() as boolean;
        const value = isActive ? "In Use" : "Out of Service";

        const successStatuses = ["In Use"];
        const dangerStatuses = ["Out of Service"];

        return (
          <div
            className={cn(
              "flex items-center w-fit px-2.5 py-1.5 border rounded-lg",
              successStatuses.includes(value)
                ? "text-success border-success"
                : dangerStatuses.includes(value)
                ? "text-danger border-danger"
                : "text-black border-black"
            )}
          >
            <p className="text-sm">{value}</p>
          </div>
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      header: () => null,
      cell: ({ row }) => {
        const driverId = row.original.driver_id;
        const companyName = row.original.company_name;

        const encodedCompanyName = encodeURIComponent(companyName);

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
              onClick={() => handleDeleteClick(companyName)}
              className="cursor-pointer"
            >
              <TrashIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <TrashModal
              open={open && selectedCompanyId == companyName}
              onClose={closeModal}
              title="Company"
            />
          </div>
        );
      },
    }),
  ];

  return (
    <div>
      <Heading
        title="Vehicle List"
        options={[
          { label: "All", value: "all" },
          { label: "Gold Member", value: "gold_member" },
          { label: "Business Member", value: "business_member" },
          { label: "Basic Member", value: "basic_member" },
        ]}
      />

      <Table
        isLoading={isLoading}
        noDataClassName="h-[486px]"
        className="mt-5"
        data={vehicles?.items ?? []}
        columns={columns}
      />

      <Pagination
        totalCount={vehicles?.count}
        limit={page_size}
        offset={page}
        isDataAvailable={(vehicles?.items?.length ?? 0) >= page_size}
      />
    </div>
  );
};
export default VehiclesTab;

"use client";

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { useRouter, useSearchParams } from "next/navigation";
import EyeIcon from "public/icons/eye.svg";
import TrashIcon from "public/icons/trash.svg";
import GoldMemberIcon from "public/icons/diamonds.svg";
import BusinessMemberIcon from "public/icons/badge.svg";
import BasicMemberIcon from "public/icons/layers.svg";
import { JSX, useState } from "react";
import TrashModal from "../Shared/TrashModal";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getCompaniesList } from "@/services/api/company";

const columnHelper = createColumnHelper<any>();

const CompanyTable = ({ className }: { className?: String }) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

  const page_size = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const page = params.get("offset") ? parseInt(params.get("offset")!) : 1;

  const { data: companies, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.COMPANIES, page],
    queryFn: () => getCompaniesList({ page: page, page_size: page_size }),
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
          Company’s ID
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
          Company’s Name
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
    columnHelper.accessor("company_type", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Type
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
    columnHelper.accessor("tel_number", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Phone number
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">
            {info.getValue() === null || " " ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => null,
      cell: ({ row }) => {
        const companyId = row.original.id;

        return (
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push(`/companys/${companyId}`)}
              className="cursor-pointer"
              aria-label="View details"
            >
              <EyeIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <button
              onClick={() => handleDeleteClick(companyId)}
              className="cursor-pointer"
            >
              <TrashIcon className="text-gray-700 hover:text-gray-1000" />
            </button>

            <TrashModal
              open={open && selectedCompanyId == companyId}
              onClose={closeModal}
              title="Company"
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
        noDataClassName="h-[486px]"
        className="mt-5"
        data={companies?.items ?? []}
        columns={columns}
      />
      <Pagination
        totalCount={companies?.count}
        limit={page_size}
        offset={page}
        isDataAvailable={(companies?.items?.length ?? 0) >= page_size}
      />
    </div>
  );
};
export default CompanyTable;

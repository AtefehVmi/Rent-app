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

const columnHelper = createColumnHelper<any>();

const mockData = [
  {
    company: "Alpha Inc.",
    brand: "AlphaBrand",
    type: "Technology",
    staff_no: 120,
    partner: "Gold Member",
    active_driver: 34,
    order_id: "1001",
  },
  {
    company: "Beta Corp.",
    brand: "BetaLine",
    type: "Logistics",
    staff_no: 85,
    partner: "Business Member",
    active_driver: 27,
    order_id: "1002",
  },
  {
    company: "Gamma LLC",
    brand: "GammaGear",
    type: "Retail",
    staff_no: 200,
    partner: "Basic Member",
    active_driver: 58,
    order_id: "1003",
  },
  {
    company: "Delta Co.",
    brand: "DeltaForce",
    type: "Manufacturing",
    staff_no: 95,
    partner: "Basic Member",
    active_driver: 19,
    order_id: "1004",
  },
  {
    company: "Epsilon Ltd.",
    brand: "EpsiTech",
    type: "Consulting",
    staff_no: 60,
    partner: "Gold Member",
    active_driver: 12,
    order_id: "1005",
  },
  {
    company: "Zeta Systems",
    brand: "ZetaNet",
    type: "Networking",
    staff_no: 140,
    partner: "Business Member",
    active_driver: 49,
    order_id: "1006",
  },
  {
    company: "Eta Group",
    brand: "EtaEdge",
    type: "Finance",
    staff_no: 210,
    partner: "Gold Member",
    active_driver: 71,
    order_id: "1007",
  },
  {
    company: "Theta Ltd.",
    brand: "ThetaX",
    type: "Healthcare",
    staff_no: 75,
    partner: "Business Member",
    active_driver: 20,
    order_id: "1008",
  },
  {
    company: "Iota Enterprises",
    brand: "IotaInnovate",
    type: "Biotech",
    staff_no: 50,
    partner: "Basic Member",
    active_driver: 5,
    order_id: "1009",
  },
  {
    company: "Kappa Inc.",
    brand: "KappaWorks",
    type: "Education",
    staff_no: 130,
    partner: "Gold Member",
    active_driver: 38,
    order_id: "1010",
  },
];

const CompanyTable = ({ className }: { className?: String }) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 8;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const paginatedData = mockData.slice(offset, offset + limit);

  const handleDeleteClick = (orderId: string | null) => {
    setSelectedCompanyId(orderId);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedCompanyId(null);
  };

  const columns = [
    columnHelper.accessor("company", {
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
    columnHelper.accessor("brand", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Brand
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
    columnHelper.accessor("type", {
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
    columnHelper.accessor("staff_no", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Staff No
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
    columnHelper.accessor("partner", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Partner Tier
        </p>
      ),
      cell: (info) => {
        const value = info.getValue();
        const tierIcons: Record<string, JSX.Element> = {
          "Gold Member": <GoldMemberIcon className="text-[#FFD700]" />,
          "Business Member": <BusinessMemberIcon className="text-[#00BFFF]" />,
          "Basic Member": <BasicMemberIcon className="text-[#9CA3AF]" />,
        };

        return (
          <div className="flex items-center gap-1 whitespace-nowrap">
            {tierIcons[value] ?? null}
            <span className="text-sm text-black">{value ?? "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("active_driver", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Active Drivers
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
        const companyId = row.original.company;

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
export default CompanyTable;

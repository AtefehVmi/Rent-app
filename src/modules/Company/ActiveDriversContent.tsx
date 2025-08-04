"use client";

import Table from "@/components/Table";
import Heading from "../Shared/Heading";
import { createColumnHelper } from "@tanstack/react-table";
import { useRouter, useSearchParams } from "next/navigation";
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

const columnHelper = createColumnHelper<any>();

const mockData = [
  {
    driver_id: "DRV-1001",
    status: "online",
    company_name: "Alpha Logistics",
    account_tier: "Gold Member",
    lifetime: 120,
    vehicle: "Toyota Camry - 2019 - Blue",
    email: "driver1@example.com",
    order_id: "ORD-1001",
  },
  {
    driver_id: "DRV-1002",
    status: "offline",
    company_name: "Beta Transport",
    account_tier: "Business Member",
    lifetime: 95,
    vehicle: "Honda Accord - 2020 - White",
    email: "driver2@example.com",
    order_id: "ORD-1002",
  },
  {
    driver_id: "DRV-1003",
    status: "online",
    company_name: "Gamma Movers",
    account_tier: "Basic Member",
    lifetime: 60,
    vehicle: "Ford F-150 - 2018 - Black",
    email: "driver3@example.com",
    order_id: "ORD-1003",
  },
  {
    driver_id: "DRV-1004",
    status: "online",
    company_name: "Delta Haulers",
    account_tier: "Gold Member",
    lifetime: 150,
    vehicle: "Chevrolet Silverado - 2021 - Red",
    email: "driver4@example.com",
    order_id: "ORD-1004",
  },
  {
    driver_id: "DRV-1005",
    status: "offline",
    company_name: "Epsilon Freight",
    account_tier: "Business Member",
    lifetime: 85,
    vehicle: "Ram 1500 - 2019 - Silver",
    email: "driver5@example.com",
    order_id: "ORD-1005",
  },
  {
    driver_id: "DRV-1006",
    status: "online",
    company_name: "Zeta Delivery",
    account_tier: "Basic Member",
    lifetime: 45,
    vehicle: "Nissan Titan - 2017 - Gray",
    email: "driver6@example.com",
    order_id: "ORD-1006",
  },
  {
    driver_id: "DRV-1007",
    status: "online",
    company_name: "Eta Logistics",
    account_tier: "Gold Member",
    lifetime: 130,
    vehicle: "Toyota Tacoma - 2020 - Blue",
    email: "driver7@example.com",
    order_id: "ORD-1007",
  },
  {
    driver_id: "DRV-1008",
    status: "offline",
    company_name: "Theta Movers",
    account_tier: "Basic Member",
    lifetime: 55,
    vehicle: "Ford Ranger - 2019 - White",
    email: "driver8@example.com",
    order_id: "ORD-1008",
  },
];

const ActiveDriversContent = () => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 1;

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
    columnHelper.accessor("driver_id", {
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
    columnHelper.accessor("status", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Status Badge
        </p>
      ),
      cell: (info) => {
        const value =
          info.getValue().charAt(0).toUpperCase() + info.getValue().slice(1);

        const successStatuses = ["Online"];
        const dangerStatuses = ["Offline"];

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
            <p className="text-sm">{value || "null"}</p>
          </div>
        );
      },
    }),
    columnHelper.accessor("company_name", {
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
    columnHelper.accessor("account_tier", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Account Tier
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
    columnHelper.accessor("lifetime", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Lifetime Trip
        </p>
      ),
      cell: (info) => (
        <div className="whitespace-nowrap">
          <p className="text-sm text-black">{info.getValue()}</p>
        </div>
      ),
    }),
    columnHelper.accessor("vehicle", {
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
    columnHelper.accessor("email", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Phone/Email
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

            <button
              className="cursor-pointer"
              onClick={() =>
                router.push(`/companys/${encodedCompanyName}/${driverId}`)
              }
            >
              <DotsIcon className="text-gray-700 hover:text-gray-1000" />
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
        title="Active Drivers"
        options={[
          { label: "All", value: "all" },
          { label: "Gold Member", value: "gold_member" },
          { label: "Business Member", value: "business_member" },
          { label: "Basic Member", value: "basic_member" },
        ]}
      />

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
export default ActiveDriversContent;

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
import { getCompanyDrivers } from "@/services/api/company";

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

  const { data: drivers, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.COMPANY_DRIVERS, companyId, page, page_size],
    queryFn: () =>
      getCompanyDrivers(companyId, { page: page, page_size: page_size }),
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
        isLoading={isLoading}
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
export default ActiveDriversContent;

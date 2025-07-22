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

const columnHelper = createColumnHelper<any>();

export const mockData = [
  {
    driver_id: "DRV001",
    status: "online",
    company: "Bolt Logistics",
    partner: "Gold Member",
    lifetime: 1402,
    phone: "+1 (555) 123-4567",
  },
  {
    driver_id: "DRV002",
    status: "offline",
    company: "QuickMove",
    partner: "Business Member",
    lifetime: 839,
    phone: "+1 (555) 987-6543",
  },
  {
    driver_id: "DRV003",
    status: "online",
    company: "GreenGo",
    partner: "Basic Member",
    lifetime: 652,
    phone: "+1 (555) 222-3344",
  },
  {
    driver_id: "DRV004",
    status: "offline",
    company: "FastFleet",
    partner: "Gold Member",
    lifetime: 2020,
    phone: "+1 (555) 111-2233",
  },
  {
    driver_id: "DRV005",
    status: "offline",
    company: "EcoTrans",
    partner: "Business Member",
    lifetime: 453,
    phone: "johndoe@example.com",
  },
  {
    driver_id: "DRV006",
    status: "online",
    company: "ZoomRides",
    partner: "Basic Member",
    lifetime: 1376,
    phone: "driver.zoomer@transport.com",
  },
  {
    driver_id: "DRV007",
    status: "online",
    company: "RocketDelivery",
    partner: "Gold Member",
    lifetime: 710,
    phone: "+1 (555) 444-5566",
  },
  {
    driver_id: "DRV008",
    status: "offline",
    company: "UrbanMovers",
    partner: "Business Member",
    lifetime: 935,
    phone: "urban.driver@email.com",
  },
];

const DriverTable = ({
  className,
  filterByStatus,
}: {
  className?: String;
  filterByStatus?: string;
}) => {
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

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
          Status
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
    columnHelper.accessor("partner", {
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
          <p className="text-sm text-black">
            {info.getValue() === null ? "-" : info.getValue()}
          </p>
        </div>
      ),
    }),
    columnHelper.accessor("phone", {
      header: () => (
        <p className="text-gray-1100 whitespace-nowrap font-medium text-xs">
          Phone/Email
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
        const driverId = row.original.driver_id;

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
        noData={NoDataImage}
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
export default DriverTable;

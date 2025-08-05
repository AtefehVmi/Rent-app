"use client";

import GoldMemberIcon from "public/icons/diamonds.svg";
import BasicMemberIcon from "public/icons/layers.svg";
import BusinessMemberIcon from "public/icons/badge.svg";
import DriverInfoCard from "./DriverInfoCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getDriverDetails } from "@/services/api/driver";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { formatDate } from "@/constants/FromatDate";

const DriverDetailsContent = () => {
  const pathname = usePathname();

  const id = pathname.split("/").pop();
  const driverId = Number(id);

  const { data: driver, isLoading } = useQuery({
    queryKey: QUERY_KEYS.DRIVER_DETAILS,
    queryFn: () => getDriverDetails(driverId),
  });

  return (
    <div>
      <div className="bg-gray-200 rounded-lg py-5 px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex items-center gap-4.5">
            {!driver?.profile ? (
              <div className="h-16 md:h-22 w-16 md:w-22 border-2 border-accent-100 rounded-full bg-gray-400"></div>
            ) : (
              <Image
                src={driver?.profile}
                alt=""
                className="h-16 md:h-22 w-16 md:w-22 object-cover border-2 border-accent-100 rounded-full"
              />
            )}

            <div>
              {!isLoading ? (
                <p className="text-gray-1100 text-base md:text-lg font-medium">
                  {driver?.user?.first_name || "-"}{" "}
                  {driver?.user?.last_name || "-"}
                </p>
              ) : (
                <div className="bg-gray-700 h-5 animate-pulse w-28 rounded" />
              )}

              {!isLoading ? (
                <p className="mt-1 text-gray-1000 text-xs md:text-sm">
                  {driver?.user?.email || "-"}
                </p>
              ) : (
                <div className="bg-gray-700 h-4 animate-pulse w-36 mt-1 rounded" />
              )}
            </div>
          </div>

          <div className="mt-4.5 md:mt-0">
            <div className="mt-3 flex items-center gap-1">
              <p className="text-gray-900 text-xs">Sign up Date: </p>
              <p className="text-gray-1100 text-xs">
                {driver?.created ? formatDate(driver.created) : "-"}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1">
              <p className="text-gray-900 text-xs">Last Active timestamp: </p>
              <p className="text-gray-1100 text-xs">12 Jan 2025</p>
            </div>
          </div>
        </div>
      </div>

      <DriverInfoCard
        data={driver ?? null}
        isLoading={isLoading}
        className="mt-4"
      />
    </div>
  );
};
export default DriverDetailsContent;

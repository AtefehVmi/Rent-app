"use client";

import DriverInfoCard from "./DriverInfoCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getDriverDetails, getDriverLocation } from "@/services/api/driver";
import { usePathname } from "next/navigation";
import DriverLocation from "./DriverLocation";
import DriverProfile from "./DriverProfile";
import DriverDocuments from "./DriverDocuments";

const DriverDetailsContent = () => {
  const pathname = usePathname();

  const id = pathname.split("/").pop();
  const driverId = Number(id);

  const { data: driver, isLoading } = useQuery({
    queryKey: QUERY_KEYS.DRIVER_DETAILS,
    queryFn: () => getDriverDetails(driverId),
  });

  const { data: driverLocation } = useQuery({
    queryKey: QUERY_KEYS.DRIVER_LOCATION,
    queryFn: () => getDriverLocation(driverId),
  });

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-18 gap-4 h-full">
        <div className="lg:col-span-10 h-full">
          <DriverProfile driver={driver || null} isLoading={isLoading} />

          <DriverLocation className="" location={driverLocation || null} />
        </div>

        <DriverInfoCard
          data={driver ?? null}
          isLoading={isLoading}
          className="lg:col-span-8 h-fit"
        />
      </div>

      <div className="mt-4">
        <DriverDocuments data={driver ?? null} isLoading={isLoading} />
      </div>
    </>
  );
};
export default DriverDetailsContent;

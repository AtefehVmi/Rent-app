"use client";

import Map from "@/components/Map";
import { Location } from "@/schema/driverSchema";
import cn from "@/utils/cn";
import { useEffect, useState } from "react";

const DriverLocation = ({
  location,
  className,
}: {
  location: Location | null;
  className?: string;
}) => {
  const [locationData, setLocationData] = useState({
    lat: 0,
    lng: 0,
  });

  useEffect(() => {
    if (location?.location) {
      setLocationData(location.location);
    }
  }, [location]);

  return (
    <div
      className={cn("mt-4 border border-gray-200 p-6 rounded-lg", className)}
    >
      <p className="text-gray-1100 text-base font-bold">Location</p>

      <Map
        location={locationData}
        setLocation={setLocationData}
        className={"md:w-[536px] w-full h-[220px] md:h-[239px] mt-6"}
      />
    </div>
  );
};
export default DriverLocation;

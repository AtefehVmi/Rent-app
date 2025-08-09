"use client";

import Map from "@/components/Map";
import { useState } from "react";

const OnlineDriversMap = () => {
  const [location, setLocation] = useState({ lat: 0, lng: 0 });

  return (
    <div className="border border-primary-50">
      <div className="bg-gray-300 px-4.5 py-2.25">
        <p className="text-gray-1100 font-medium text-base">
          All Online Driver
        </p>
      </div>

      <Map
        location={location}
        setLocation={setLocation}
        className="p-5 w-full h-[220px] md:h-[450px]"
      />
    </div>
  );
};
export default OnlineDriversMap;

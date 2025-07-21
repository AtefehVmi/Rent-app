"use client";

import InputText from "@/components/Input";
import Map from "@/components/Map";
import CreditCardImage from "public/icons/credit-card.svg";
import { useState } from "react";

const LocationTab = () => {
  const [locationData, setLocationData] = useState({
    lat: 0,
    lng: 0,
  });

  return (
    <div>
      <div className="bg-gray-300 px-4.5 py-2.25 flex items-center justify-between">
        <p className="text-gray-1100 text-lg font-medium">
          Current Location of Driver
        </p>

        <div className="rounded px-2 py-1 border border-[#1987543D] flex items-center gap-1">
          <div className="bg-[#198754] rounded-full w-1.5 h-1.5"></div>
          <p className="text-[#198754] text-xs">Online</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <Map
          location={locationData}
          setLocation={setLocationData}
          className={"md:w-[580px] w-[280px] h-[504px]"}
        />

        <div className="border border-gray-200 bg-white rounded-lg grid grid-cols-2 gap-x-4 gap-y-3 py-5 px-4.5 max-h-[480px] overflow-auto">
          <InputText inputColor={true} readOnly label="Shipment Number" />
          <InputText inputColor={true} readOnly label="Origin Address" />
          <InputText inputColor={true} readOnly label="Destination Address" />
          <InputText inputColor={true} readOnly label="Floor Number" />
          <InputText inputColor={true} readOnly label="Date/Time" />
          <InputText inputColor={true} readOnly label="Men" />
          <InputText inputColor={true} readOnly label="Stairs" />
          <InputText inputColor={true} readOnly label="Tail Lift" />
          <InputText inputColor={true} readOnly label="Total Amount" />
          <div>
            <p>Payment</p>
            <div className="py-2 flex items-center gap-3">
              <CreditCardImage />
              <p className="text-gray-1000 text-sm font-medium">Credit Cart</p>
            </div>
          </div>
          <InputText inputColor={true} readOnly label="Country" />
          <InputText inputColor={true} readOnly label="City" />
          <InputText inputColor={true} readOnly label="Address" />
          <InputText inputColor={true} readOnly label="Current Order" />
        </div>
      </div>
    </div>
  );
};
export default LocationTab;

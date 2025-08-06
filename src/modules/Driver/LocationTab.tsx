"use client";

import InputText from "@/components/Input";
import Map from "@/components/Map";
import CreditCardImage from "public/icons/credit-card.svg";
import { useState } from "react";
import NoDriverImage from "public/img/no-driver.png";
import Image from "next/image";

const LocationTab = () => {
  const [locationData, setLocationData] = useState({
    lat: 0,
    lng: 0,
  });

  const currentStatus: "Online" | "Offline" = "Online";
  const onTrip = false;

  return (
    <div>
      <div className="bg-gray-300 px-4.5 py-2.25 flex items-center justify-between">
        <p className="text-gray-1100 text-lg font-medium">
          Current Location of Driver
        </p>

        {currentStatus === "Online" ? (
          <div className="rounded px-2 py-1 border border-[#1987543D] flex items-center gap-1">
            <div className="bg-[#198754] rounded-full w-1.5 h-1.5"></div>
            <p className="text-[#198754] text-xs">{currentStatus}</p>
          </div>
        ) : (
          <div className="border border-gray-200 rounded px-2 py-1 flex items-center gap-1">
            <div className="bg-gray-700 rounded-full w-1.5 h-1.5"></div>
            <p className="text-gray-700 text-xs">{currentStatus}</p>
          </div>
        )}
      </div>

      {currentStatus === "Online" ? (
        <div className="mt-5 grid md:grid-cols-2 gap-4">
          <Map
            location={locationData}
            setLocation={setLocationData}
            className={"md:w-[580px] w-[280px] h-[280px] md:h-[504px]"}
          />

          {onTrip ? (
            <div className="border border-gray-200 bg-white rounded-lg grid lg:grid-cols-2 gap-x-4 gap-y-3 py-5 px-4.5">
              <InputText inputColor={true} readOnly label="Shipment Number" />
              <InputText inputColor={true} readOnly label="Origin Address" />
              <InputText
                inputColor={true}
                readOnly
                label="Destination Address"
              />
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
                  <p className="text-gray-1000 text-sm font-medium">
                    Credit Cart
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-gray-200 bg-white rounded-lg py-5 px-4.5">
              <div className="grid lg:grid-cols-2 gap-x-4 gap-y-3">
                <InputText inputColor={true} readOnly label="Country" />
                <InputText inputColor={true} readOnly label="City" />
                <InputText inputColor={true} readOnly label="Address" />
                <InputText inputColor={true} readOnly label="Current Order" />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center justify-center h-[500px]">
          <div>
            <Image src={NoDriverImage} alt="" quality={100} />
            <p className="mt-3 text-gray-1000">Driver is not online</p>
          </div>
        </div>
      )}
    </div>
  );
};
export default LocationTab;

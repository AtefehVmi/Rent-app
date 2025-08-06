"use client";

import cn from "@/utils/cn";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import DriverDetailsContent from "./DriverDetailsContent";
import DriverOrderTab from "./DriverOrderTab";
import LocationIcon from "public/icons/location.svg";
import Button from "@/components/Button";
import EyeIcon from "public/icons/eye-outlined.svg";
import LocationTab from "./LocationTab";
import Link from "next/link";

const tabs = [
  {
    title: "Details",
    mobileTitle: "Driver's list > Driver Details",
    key: "details",
    content: <DriverDetailsContent />,
  },
  {
    title: "Orders",
    mobileTitle:
      "Company’s List > Company Details > Active Drivers > Driver’s Order",
    key: "orders",
    content: <DriverOrderTab />,
  },
  {
    title: "Location",
    mobileTitle: "Driver’s List > Driver Details > Location",
    key: "location",
    content: <LocationTab />,
  },
];

const DetailsTabgroup = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const id = pathname.split("/").pop();
  const driverId = Number(id);

  const activeTab = searchParams.get("tab") || tabs[0].key;

  const handleTabClick = (tabKey: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set("tab", tabKey);
    router.push(`${pathname}?${newParams.toString()}`);
  };

  const activeTabObject = useMemo(() => {
    return tabs.find((tab) => tab.key === activeTab);
  }, [activeTab]);

  return (
    <div>
      <p className="text-black text-lg font-bold mb-6 block md:hidden">
        {activeTabObject?.mobileTitle}
      </p>

      {activeTab === "orders" && (
        <div className="bg-accent-100 rounded px-3 py-1.75 flex flex-col lg:flex-row lg:items-center justify-between w-full mb-6 relative overflow-hidden">
          <div className="absolute bg-white/10 h-[225px] w-[225px] -right-[112px] lg:-right-[62px] -bottom-[112px] lg:-bottom-[41px] rounded-full"></div>
          <div className="absolute bg-white/20 h-[152px] w-[152px] -right-[76px] -bottom-[76px] lg:-right-[25px] lg:-bottom-[4px] rounded-full"></div>

          <div className="flex items-center gap-2">
            <LocationIcon />
            <p className="text-white text-base">Current Trip</p>
          </div>

          <div className="flex items-end justify-between">
            <div className="flex flex-col lg:flex-row lg:flex-wrap lg:items-center gap-1 lg:gap-4">
              <div className="flex items-center gap-1">
                <p className="text-xs text-gray-600">Origin :</p>
                <p className="text-sm font-medium text-white">
                  LA-ST15-House 2
                </p>
              </div>

              <div className="bg-white/20 w-px h-4 rotate-90 lg:rotate-0 ml-2 lg:ml-0"></div>

              <div className="flex items-center gap-1">
                <p className="text-xs text-gray-600">Destination :</p>
                <p className="text-sm font-medium text-white">
                  LA-ST15-House 2
                </p>
              </div>

              <div className="bg-white/20 w-px h-4 rotate-90 lg:rotate-0 ml-2 lg:ml-0"></div>

              <div className="flex items-center gap-1">
                <p className="text-xs text-gray-600">User :</p>
                <p className="text-sm font-medium text-white">John Lee</p>
              </div>

              <div className="bg-white/20 w-px h-4 rotate-90 lg:rotate-0 ml-2 lg:ml-0"></div>

              <div className="flex items-center gap-1">
                <p className="text-xs text-gray-600">Vehicle :</p>
                <p className="text-sm font-medium text-white">Toyota</p>
              </div>
            </div>
            <Link
              className="z-10 flex lg:hidden"
              href={`/drivers/${driverId}?tab=location`}
            >
              <Button Icon={EyeIcon}>View</Button>
            </Link>
          </div>

          <Link
            className="z-10 hidden lg:flex"
            href={`/drivers/${driverId}?tab=location`}
          >
            <Button Icon={EyeIcon}>View</Button>
          </Link>
        </div>
      )}

      <div className="flex items-center gap-7 border-b border-gray-300 w-full">
        {tabs.map((tab) => (
          <button
            onClick={() => handleTabClick(tab.key)}
            key={tab.key}
            className={cn(
              "py-2 px-2.5 text-base border-b cursor-pointer font-medium",
              activeTab === tab.key
                ? "border-accent-100 text-gray-1100"
                : "border-transparent hover:text-black/80 text-gray-1000"
            )}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div className="pt-5.5">{activeTabObject?.content}</div>
    </div>
  );
};

export default DetailsTabgroup;

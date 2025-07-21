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

const tabs = [
  {
    title: "Details",
    key: "details",
    content: <DriverDetailsContent />,
  },
  {
    title: "Orders",
    key: "orders",
    content: <DriverOrderTab />,
  },
  {
    title: "Location",
    key: "location",
    content: <LocationTab />,
  },
];

const DetailsTabgroup = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeTab = searchParams.get("tab") || tabs[0].key;

  const handleTabClick = (tabKey: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set("tab", tabKey);
    router.push(`${pathname}?${newParams.toString()}`);
  };

  const activeTabContent = useMemo(() => {
    return tabs.find((tab) => tab.key === activeTab)?.content ?? null;
  }, [activeTab]);

  return (
    <div>
      {activeTab === "orders" && (
        <div className="bg-accent-100 rounded px-3 py-1.75 flex items-center justify-between w-full mb-6 relative overflow-hidden">
          <div className="absolute bg-white/10 h-[225px] w-[225px] -right-[62px] -bottom-[41px] rounded-full"></div>
          <div className="absolute bg-white/20 h-[152px] w-[152px] -right-[25px] -bottom-[4px] rounded-full"></div>

          <div className="flex items-center gap-2">
            <LocationIcon />
            <p className="text-white text-base">Current Trip</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <p className="text-xs text-gray-600">Origin :</p>
              <p className="text-sm font-medium text-white">LA-ST15-House 2</p>
            </div>

            <div className="bg-white/20 w-px h-4"></div>

            <div className="flex items-center gap-1">
              <p className="text-xs text-gray-600">Destination :</p>
              <p className="text-sm font-medium text-white">LA-ST15-House 2</p>
            </div>

            <div className="bg-white/20 w-px h-4"></div>

            <div className="flex items-center gap-1">
              <p className="text-xs text-gray-600">User :</p>
              <p className="text-sm font-medium text-white">John Lee</p>
            </div>

            <div className="bg-white/20 w-px h-4"></div>

            <div className="flex items-center gap-1">
              <p className="text-xs text-gray-600">Vehicle :</p>
              <p className="text-sm font-medium text-white">Toyota</p>
            </div>
          </div>

          <Button Icon={EyeIcon} className="z-10">
            View
          </Button>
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

      <div className="pt-5.5">{activeTabContent}</div>
    </div>
  );
};

export default DetailsTabgroup;

"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Heading from "../Shared/Heading";
import { useMemo } from "react";
import cn from "@/utils/cn";
import DriverTable from "./DriverTable";

const tabs = [
  {
    title: "Online Drivers",
    key: "online",
    content: (
      <>
        <Heading title="Online Driver’s List" />

        <DriverTable filterByStatus="Online" className={"mt-5"} />
      </>
    ),
  },
  {
    title: "All Drivers",
    key: "all",
    content: (
      <>
        <Heading title="Order’s List" />
        <DriverTable className={"mt-5"} />
      </>
    ),
  },
];

const DriverTabgroup = () => {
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
export default DriverTabgroup;

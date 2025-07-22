"use client";

import cn from "@/utils/cn";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import CompanyDetailsContent from "./CompanyDetialsContent";
import ActiveDriversContent from "./ActiveDriversContent";

const tabs = [
  {
    title: "Details",
    mobileTitle: "Company’s List > Company Details",
    key: "details",
    content: <CompanyDetailsContent />,
  },
  {
    title: "Active Drivers",
    mobileTitle: "Company’s List > Company Details > Active Drivers",
    key: "active_drivers",
    content: <ActiveDriversContent />,
  },
];

const CompanyTabgroup = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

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

      <div className="pt-6">{activeTabObject?.content}</div>
    </div>
  );
};
export default CompanyTabgroup;

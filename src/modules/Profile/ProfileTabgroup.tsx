"use client";

import cn from "@/utils/cn";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import ProfileContent from "./ProfileContent";
import SecurityContent from "./SecurityContent";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/services/api/auth";
import { QUERY_KEYS } from "@/constants/keys";

const ProfileTabgroup = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const { data: user, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const tabs = [
    {
      title: "Profile",
      key: "profile",
      content: <ProfileContent user={user} isLoading={isLoading} />,
    },
    {
      title: "Security",
      key: "security",
      content: <SecurityContent />,
    },
  ];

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
        {activeTabObject?.title}
      </p>

      <div className="bg-gray-200 rounded-lg py-5 px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex items-center gap-4.5">
            <div className="h-16 md:h-22 w-16 md:w-22 border-2 border-accent-100 rounded-full bg-gray-400"></div>

            <div>
              {!isLoading ? (
                <p className="text-gray-1100 text-base md:text-lg font-medium">
                  {user?.first_name || "-"} {user?.last_name || "-"}
                </p>
              ) : (
                <div className="bg-gray-700 h-5 animate-pulse w-28 rounded" />
              )}

              {!isLoading ? (
                <p className="mt-1 text-gray-1000 text-xs md:text-sm">
                  {user?.email || "-"}
                </p>
              ) : (
                <div className="bg-gray-700 h-4 animate-pulse w-36 mt-1 rounded" />
              )}
            </div>
          </div>

          <div className="mt-4.5 md:mt-0">
            <div className="mt-3 flex items-center gap-1">
              <p className="text-gray-900 text-xs">Sign up Date: </p>
              <p className="text-gray-1100 text-xs">11 Jan 2025</p>
            </div>

            <div className="mt-3 flex items-center gap-1">
              <p className="text-gray-900 text-xs">Last Active timestamp: </p>
              <p className="text-gray-1100 text-xs">12 Jan 2025</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg p-4.5 mt-6">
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
    </div>
  );
};
export default ProfileTabgroup;

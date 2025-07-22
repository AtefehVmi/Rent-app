"use client";

import cn from "@/utils/cn";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import ProfileDetails from "./ProfileDetails";
import Heading from "../Shared/Heading";
import UserOrdersTable from "./UserOrdersTable";
import TransactionsTable from "./TransactionsTable";

const getTabs = (title: string) => [
  {
    title: "Profile",
    mobileTitle: "User's list > User Detail",
    key: "profile",
    content: <ProfileDetails />,
  },
  {
    title: "Orders",
    mobileTitle: "User's list > User Detail > Orders",
    key: "orders",
    content: (
      <>
        <Heading
          title={title}
          options={[
            { label: "All", value: "all" },
            { label: "In Progress", value: "in_progress" },
            { label: "Completed", value: "completed" },
            { label: "Canceled", value: "canceled" },
            { label: "Scheduled", value: "scheduled" },
          ]}
        />
        <UserOrdersTable className="mt-5" />
      </>
    ),
  },
  {
    title: "Transactions",
    mobileTitle: "User's list > User Detail > Transactions",
    key: "transactions",
    content: (
      <>
        <Heading
          title={"Transactions"}
          options={[
            { label: "All", value: "all" },
            { label: "In Progress", value: "in_progress" },
            { label: "Completed", value: "completed" },
            { label: "Canceled", value: "canceled" },
            { label: "Scheduled", value: "scheduled" },
          ]}
        />
        <TransactionsTable />
      </>
    ),
  },
];

const UserDetailTabgroup = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const userId = segments[segments.length - 1]?.split("?")[0] ?? "";

  const activeTab = searchParams.get("tab") || "profile";

  const handleTabClick = (tabKey: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set("tab", tabKey);
    router.push(`${pathname}?${newParams.toString()}`);
  };

  const tabItems = useMemo(() => getTabs(userId), [userId]);

  const activeTabObject = useMemo(
    () => tabItems.find((tab) => tab.key === activeTab),
    [tabItems, activeTab]
  );

  return (
    <div>
      <p className="text-black text-lg font-bold block md:hidden mb-6">
        {activeTabObject?.mobileTitle}
      </p>

      <div className="flex items-center gap-7 border-b border-gray-300 w-full">
        {tabItems.map((tab) => (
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

export default UserDetailTabgroup;

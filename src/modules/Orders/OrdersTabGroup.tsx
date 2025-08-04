"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Heading from "../Shared/Heading";
import { useMemo } from "react";
import cn from "@/utils/cn";
import OrdersTable from "./OrdersTable";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrdersList } from "@/services/api/order";

const OrdersTabGroup = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const { data: orders, isLoading } = useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: () => getOrdersList(),
  });

  const tabs = [
    {
      title: "On Going Orders",
      mobileTitle: "On Going Order’s List",
      key: "ongoing",
      content: (
        <>
          <Heading title="On Going Order’s List" />

          <OrdersTable
            isLoading={isLoading}
            data={orders}
            filterByStatus="ON_HOLD"
            className={"mt-5"}
          />
        </>
      ),
    },
    {
      title: "All Orders",
      mobileTitle: "Order’s List",
      key: "all",
      content: (
        <>
          <Heading
            options={[
              { label: "All", value: "all" },
              { label: "Completed", value: "completed" },
              { label: "On Way", value: "oneway" },
              { label: "Canceled", value: "canceled" },
              { label: "Scheduled", value: "scheduled" },
            ]}
            title="Order’s List"
          />
          <OrdersTable isLoading={isLoading} data={orders} className={"mt-5"} />
        </>
      ),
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

      <div className="pt-5.5">{activeTabObject?.content}</div>
    </div>
  );
};
export default OrdersTabGroup;

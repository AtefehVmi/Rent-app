"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import cn from "@/utils/cn";
import DetailsTab from "./DetailsTab";
import Map from "@/components/Map";
import DriverContent from "./DriverContent";
import ClientContent from "./ClientContent";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrdersList } from "@/services/api/order";

const OrderDetails = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [locationData, setLocationData] = useState({
    lat: 0,
    lng: 0,
  });

  const id = pathname.split("/").pop();
  const orderId = Number(id);

  const { data: order, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, orderId],
    queryFn: () => getOrdersList(),
    select: (data) => data?.items.find((order) => order.id === orderId) ?? null,
    enabled: !isNaN(orderId),
  });

  useEffect(() => {
    if (order?.origin?.lat && order?.origin?.lng) {
      setLocationData({ lat: order.origin.lat, lng: order.origin.lng });
    }
  }, [order]);

  const tabs = [
    {
      title: "Order Details",
      key: "details",
      content: <DetailsTab data={order} isLoading={isLoading} />,
    },
    { title: "Driver", key: "driver", content: <DriverContent /> },
    { title: "Client", key: "client", content: <ClientContent /> },
  ];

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
    <div className="w-full grid md:grid-cols-2 gap-4">
      <div className="col-span-1 bg-white border border-gray-200 rounded-lg p-4.5">
        <div className="flex items-center gap-3 border-b border-gray-400">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabClick(tab.key)}
              className={cn(
                "p-2.5 text-sm border-b cursor-pointer",
                activeTab === tab.key
                  ? "border-accent-100 font-semibold text-gray-1100"
                  : "border-transparent hover:text-black/80 text-gray-1000"
              )}
            >
              {tab.title}
            </button>
          ))}
        </div>

        <div className="pt-8">{activeTabContent}</div>
      </div>

      <div className="mb-5">
        <div className="bg-gray-300 py-2.25 px-4.5 text-gray-1100 font-medium text-lg mb-5">
          Order live location
        </div>
        <Map
          location={locationData}
          setLocation={setLocationData}
          className={"md:w-[580px] w-[280px] h-[280px] md:h-[504px]"}
        />
      </div>
    </div>
  );
};

export default OrderDetails;

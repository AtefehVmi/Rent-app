"use client";

import InputText from "@/components/Input";
import SkeletonField from "@/components/SkeletonField";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrderDetails } from "@/services/api/order";
import { useQuery } from "@tanstack/react-query";
import { usePathname } from "next/navigation";

const DriverContent = () => {
  const pathname = usePathname();

  const id = pathname.split("/").pop();
  const orderId = Number(id);

  const { data: order, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, orderId],
    queryFn: () => getOrderDetails(orderId),
  });

  return (
    <>
      {isLoading ? (
        <div className="grid lg:grid-cols-2 gap-3">
          <SkeletonField label="Name" />
          <SkeletonField label="Last Name" />
          <SkeletonField label="Driver Id" />
          <SkeletonField label="Code" />
          <SkeletonField label="Email" />
          <SkeletonField label="Phone number" />
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-3">
          <InputText readOnly inputColor label="Name" />
          <InputText readOnly inputColor label="Last Name" />
          <InputText
            value={order?.driver?.id}
            readOnly
            inputColor
            label="Driver Id"
          />
          <InputText readOnly inputColor label="Code" />
          <InputText readOnly inputColor label="Email" />
          <InputText readOnly inputColor label="Phone number" />
        </div>
      )}
    </>
  );
};
export default DriverContent;

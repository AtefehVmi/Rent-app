"use client";

import InputText from "@/components/Input";
import SkeletonField from "@/components/SkeletonField";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrderDetails } from "@/services/api/order";
import { useQuery } from "@tanstack/react-query";
import { usePathname } from "next/navigation";

const ClientContent = () => {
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
          <SkeletonField label="User Id" />
          <SkeletonField label="Code" />
          <SkeletonField label="Email" />
          <SkeletonField label="Phone number" />
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-3">
          <InputText
            value={order?.customer?.first_name}
            readOnly
            inputColor
            label="Name"
          />
          <InputText
            value={order?.customer?.last_name}
            readOnly
            inputColor
            label="Last Name"
          />
          <InputText
            value={order?.customer?.id}
            readOnly
            inputColor
            label="User Id"
          />
          <InputText readOnly inputColor label="Code" />
          <InputText
            value={order?.customer?.email}
            readOnly
            inputColor
            label="Email"
          />
          <InputText
            value={order?.customer?.phone_number}
            readOnly
            inputColor
            label="Phone number"
          />
        </div>
      )}
    </>
  );
};
export default ClientContent;

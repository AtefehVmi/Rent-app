import OrdersTabGroup from "@/modules/Orders/OrdersTabGroup";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order List | Vanmanoo",
};

const OrdersPage = () => {
  return (
    <div>
      <OrdersTabGroup />
    </div>
  );
};
export default OrdersPage;

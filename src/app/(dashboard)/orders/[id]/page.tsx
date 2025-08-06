import OrderDetails from "@/modules/Orders/OrderDetails";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Details | Vanmanoo",
};

const OrderDetailsPage = () => {
  return <OrderDetails />;
};
export default OrderDetailsPage;

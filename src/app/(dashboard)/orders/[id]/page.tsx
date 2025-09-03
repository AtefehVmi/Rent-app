import OrderDetails from "@/modules/Orders/OrderDetails";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Details | Project",
};

const OrderDetailsPage = () => {
  return <OrderDetails />;
};
export default OrderDetailsPage;

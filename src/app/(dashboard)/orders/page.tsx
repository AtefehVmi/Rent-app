import OrdersTable from "@/modules/Orders/OrdersTable";
import Heading from "@/modules/Shared/Heading";

const OrdersPage = () => {
  return (
    <div>
      <Heading
        onGoingFilter={true}
        options={[
          { label: "All", value: "all" },
          { label: "Completed", value: "completed" },
          { label: "On Way", value: "oneway" },
          { label: "Canceled", value: "canceled" },
          { label: "Scheduled", value: "scheduled" },
        ]}
        title="Order’s List"
      />

      <OrdersTable className={"mt-5"} />
    </div>
  );
};
export default OrdersPage;

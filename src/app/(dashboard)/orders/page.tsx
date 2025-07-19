import Heading from "@/modules/Shared/Heading";

const OrdersPage = () => {
  return (
    <div>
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
    </div>
  );
};
export default OrdersPage;

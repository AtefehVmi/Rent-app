import Heading from "@/modules/Shared/Heading";

const DriversPage = () => {
  return (
    <div>
      <Heading
        options={[
          { label: "All", value: "all" },
          { label: "In Progress", value: "in_progress" },
          { label: "Completed", value: "completed" },
          { label: "Canceled", value: "canceled" },
          { label: "Scheduled", value: "scheduled" },
        ]}
        title="Driver’s List"
      />
    </div>
  );
};
export default DriversPage;

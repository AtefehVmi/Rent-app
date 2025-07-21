import Heading from "@/modules/Shared/Heading";
import UsersTable from "@/modules/User/UserTable";

const UsersPage = () => {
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
        title="User’s List"
      />

      <UsersTable className={"mt-5"} />
    </div>
  );
};
export default UsersPage;

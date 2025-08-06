import Heading from "@/modules/Shared/Heading";
import UsersTable from "@/modules/User/UserTable";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User List | Vanmanoo",
};

const UsersPage = () => {
  return (
    <div>
      <p className="text-black text-lg font-bold block md:hidden mb-6">
        User’s List
      </p>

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

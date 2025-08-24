import EmployeeTable from "@/modules/Employee/EmployeeTable";
import Heading from "@/modules/Shared/Heading";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Employee List | Vanmanoo",
};

const UsersPage = () => {
  return (
    <div>
      <p className="text-black text-lg font-bold block md:hidden mb-6">
        Employee
      </p>

      <Heading
        options={[
          { label: "All", value: "all" },
          { label: "Marketer", value: "marketer" },
          { label: "CEO", value: "ceo" },
        ]}
        title="Employee’s List"
      />

      <EmployeeTable className={"mt-5"} />
    </div>
  );
};
export default UsersPage;

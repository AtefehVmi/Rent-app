import CompanyTable from "@/modules/Company/CompanyTable";
import Heading from "@/modules/Shared/Heading";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company List | Vanmanoo",
};

const Company = () => {
  return (
    <div>
      <p className="text-black text-lg font-bold mb-6 block md:hidden">
        Company’s List
      </p>

      <Heading
        options={[
          { label: "All", value: "all" },
          { label: "Gold Member", value: "gold_member" },
          { label: "Business Member", value: "business_member" },
          { label: "Basic Member", value: "basic_member" },
        ]}
        title="Company’s List"
      />

      <CompanyTable className={"mt-5"} />
    </div>
  );
};
export default Company;

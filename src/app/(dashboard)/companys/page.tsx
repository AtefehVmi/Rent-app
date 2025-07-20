import CompanyTable from "@/modules/Company/CompanyTable";
import Heading from "@/modules/Shared/Heading";

const Company = () => {
  return (
    <div>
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

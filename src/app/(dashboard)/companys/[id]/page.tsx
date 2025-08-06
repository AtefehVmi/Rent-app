import CompanyTabgroup from "@/modules/Company/CompanyTabgroup";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company Details | Vanmanoo",
};

const CompanyDetails = () => {
  return <CompanyTabgroup />;
};
export default CompanyDetails;

"use client";

import { usePathname } from "next/navigation";
import Heading from "../Shared/Heading";
import CompanyDriverTable from "./CompanyDriverTable";

const DriverIdPage = () => {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const driverId = segments[segments.length - 1];

  return (
    <div>
      <Heading
        options={[
          { label: "All", value: "all" },
          { label: "Gold Member", value: "gold_member" },
          { label: "Business Member", value: "business_member" },
          { label: "Basic Member", value: "basic_member" },
        ]}
        title={driverId}
      />

      <CompanyDriverTable className={"mt-5"} />
    </div>
  );
};
export default DriverIdPage;

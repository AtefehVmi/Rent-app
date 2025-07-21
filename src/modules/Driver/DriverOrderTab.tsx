"use client";

import { usePathname } from "next/navigation";
import Heading from "../Shared/Heading";
import DriverOrdersTable from "./DriverOrdersTable";

const DriverOrderTab = () => {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const driverId = segments[2] || "";

  return (
    <div>
      <Heading
        title={driverId}
        options={[
          { label: "All", value: "all" },
          { label: "Completed", value: "completed" },
          { label: "On Way", value: "oneway" },
          { label: "Canceled", value: "canceled" },
          { label: "Scheduled", value: "scheduled" },
        ]}
      />
      <DriverOrdersTable className="mt-5" />
    </div>
  );
};

export default DriverOrderTab;

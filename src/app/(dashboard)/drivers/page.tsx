import DriverTabgroup from "@/modules/Driver/DriverTabgroup";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Driver List | Project",
};

const DriversPage = () => {
  return (
    <div>
      <DriverTabgroup />
    </div>
  );
};
export default DriversPage;

import UserDetailTabgroup from "@/modules/User/UserDetailTabgroup";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Details | Project",
};

const UserDetailsPage = () => {
  return <UserDetailTabgroup />;
};
export default UserDetailsPage;

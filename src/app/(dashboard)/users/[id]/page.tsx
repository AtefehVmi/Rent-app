import UserDetailTabgroup from "@/modules/User/UserDetailTabgroup";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Details | Vanmanoo",
};

const UserDetailsPage = () => {
  return <UserDetailTabgroup />;
};
export default UserDetailsPage;

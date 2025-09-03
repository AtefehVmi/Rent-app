import ProfileTabgroup from "@/modules/Profile/ProfileTabgroup";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile | Project",
};

const ProfilePage = () => {
  return <ProfileTabgroup />;
};
export default ProfilePage;

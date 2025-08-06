"use client";

import Button from "@/components/Button";
import InputText from "@/components/Input";
import PhoneInput from "@/components/PhoneInput";
import SkeletonField from "@/components/SkeletonField";
import { QUERY_KEYS } from "@/constants/keys";
import { UserDetails } from "@/schema/userSchema";
import { getUser } from "@/services/api/auth";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const ProfileContent = ({
  user,
  isLoading,
}: {
  user: UserDetails;
  isLoading?: boolean;
}) => {
  const [profileData, setProfileData] = useState({
    phone: "",
    firstname: "",
    lastname: "",
    email: "",
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        phone: user.phone_number || "",
        firstname: user.first_name || "",
        lastname: user.last_name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  return (
    <>
      {isLoading ? (
        <div className="grid md:grid-cols-2 gap-y-6 gap-x-4.5">
          <SkeletonField label="First name" />
          <SkeletonField label="Last name" />
          <SkeletonField label="Email" />
          <SkeletonField label="Phone number" />
        </div>
      ) : (
        <form>
          <div className="grid md:grid-cols-2 gap-y-6 gap-x-4.5">
            <InputText
              onChange={(e) =>
                setProfileData((prev) => ({
                  ...prev,
                  firstname: e.target.value,
                }))
              }
              value={profileData.firstname}
              placeholder="Enter First name"
              label="First name"
            />
            <InputText
              onChange={(e) =>
                setProfileData((prev) => ({
                  ...prev,
                  lastname: e.target.value,
                }))
              }
              value={profileData.lastname}
              placeholder="Enter Last name"
              label="Last name"
            />
            <InputText
              onChange={(e) =>
                setProfileData((prev) => ({ ...prev, email: e.target.value }))
              }
              value={profileData.email}
              placeholder="Enter Email"
              label="Email"
            />
            <PhoneInput
              value={profileData.phone}
              onChange={(val) =>
                setProfileData((prev) => ({ ...prev, phone: val }))
              }
            />
          </div>

          <div className="flex items-center justify-end mt-8">
            <Button variant="secondary">Save Change</Button>
          </div>
        </form>
      )}
    </>
  );
};
export default ProfileContent;

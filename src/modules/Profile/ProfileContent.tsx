"use client";

import Button from "@/components/Button";
import InputText from "@/components/Input";
import PhoneInput from "@/components/PhoneInput";
import SkeletonField from "@/components/SkeletonField";
import { QUERY_KEYS } from "@/constants/keys";
import useFetch from "@/hooks/useFetch";
import { UserDetails } from "@/schema/userSchema";
import { getUser, UpdateUserProfile } from "@/services/api/auth";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const ProfileContent = ({
  user,
  isLoading,
}: {
  user: UserDetails | undefined;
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

  const { fetch: updateFetch, loading } = useFetch(UpdateUserProfile, false, {
    toastOnError: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateFetch({
      phone_number: profileData.phone,
      first_name: profileData.firstname,
      last_name: profileData.lastname,
      email: profileData.email,
    });
  };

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
        <form onSubmit={handleSubmit}>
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
            <Button type="submit" disabled={loading} variant="secondary">
              {loading ? "Saving..." : "Save Change"}
            </Button>
          </div>
        </form>
      )}
    </>
  );
};
export default ProfileContent;

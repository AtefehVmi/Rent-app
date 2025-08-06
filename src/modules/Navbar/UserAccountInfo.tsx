"use client";

import Loader from "@/components/Loader";
import { QUERY_KEYS } from "@/constants/keys";
import { getUser } from "@/services/api/auth";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import UserImage from "public/img/user-image.png";

const UserAccountInfo = () => {
  const { data: user, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  return (
    <div className="flex items-center gap-3">
      <Image quality={100} src={UserImage} alt="" />
      <div>
        <p className="text-black font-medium text-base">
          {isLoading ? <Loader /> : user?.email}
        </p>
        <p className="text-xs text-gray-1000">Admin</p>
      </div>
    </div>
  );
};
export default UserAccountInfo;

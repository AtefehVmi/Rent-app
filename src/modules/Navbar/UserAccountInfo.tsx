"use client";

import Image from "next/image";
import UserImage from "public/img/user-image.png";

const UserAccountInfo = () => {
  return (
    <div className="flex items-center gap-3">
      <Image quality={100} src={UserImage} alt="" />
      <div>
        <p className="text-black font-medium text-base">Brad Bond</p>
        <p className="text-xs text-gray-1000">Admin</p>
      </div>
    </div>
  );
};
export default UserAccountInfo;

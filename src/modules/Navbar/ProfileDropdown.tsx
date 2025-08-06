"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import DotsMenuIcon from "public/icons/menu-dots.svg";
import UserImage from "public/img/user-image.png";
import Image from "next/image";
import SecurityIcon from "public/icons/lock.svg";
import ProfileIcon from "public/icons/user.svg";
import Button from "@/components/Button";
import SignoutIcon from "public/icons/sign-out.svg";
import Link from "next/link";
import useFetch from "@/hooks/useFetch";
import { getUser, logout } from "@/services/api/auth";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import Loader from "@/components/Loader";

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        statusRef.current &&
        !statusRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const { fetch: logoutFetch } = useFetch(logout, false, {
    toastOnError: true,
  });

  const handleLogout = async () => {
    try {
      await logoutFetch();
      localStorage.removeItem("token");
      router.push("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div ref={statusRef} className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="cursor-pointer"
      >
        <DotsMenuIcon />
      </button>

      {isOpen && (
        <div className="z-40 absolute right-0 top-11 w-72 shadow-dropdown rounded-lg bg-white p-6">
          <div className="border border-primary-50 rounded-lg py-3 px-4 flex items-center gap-3">
            <Image src={UserImage} alt="" />
            <div>
              <p className="text-gray-1100 text-base font-medium">
                {isLoading ? <Loader /> : `${data?.email}`}
              </p>
              <p className="text-gray-1000 text-xs">Admin</p>
            </div>
          </div>

          <div className="mt-4 border border-primary-50 rounded-lg py-3 px-2">
            <Link href={"/profile"}>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded p-2 flex items-center gap-3 cursor-pointer hover:bg-gray-200 w-full hover:*:text-black"
              >
                <ProfileIcon className="text-gray-1000" />
                <p className="text-gray-1000 text-sm">Profile</p>
              </button>
            </Link>

            <Link href={"/profile?tab=security"}>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded p-2 flex items-center gap-3 cursor-pointer hover:bg-gray-200 w-full hover:*:text-black"
              >
                <SecurityIcon className="text-gray-1000" />
                <p className="text-gray-1000 text-sm">Security</p>
              </button>
            </Link>
          </div>

          <Button
            disabled={isLoading}
            onClick={handleLogout}
            className="w-full mt-4"
            RightIcon={SignoutIcon}
          >
            {isLoading ? "Logging out" : "Log out"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;

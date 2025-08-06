"use client";

import GoldMemberIcon from "public/icons/diamonds.svg";
import BasicMemberIcon from "public/icons/layers.svg";
import BusinessMemberIcon from "public/icons/badge.svg";
import TotalTopupCard from "./TotalTopupCard";
import TripsDoneCard from "./TripsDoneCard";
import ClientInfoCard from "./ClientInfoCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUserDetails } from "@/services/api/user";
import { usePathname } from "next/navigation";
import { formatDate } from "@/constants/FormatDate";

const ProfileDetails = () => {
  const pathname = usePathname();
  const id = pathname.split("/").pop();
  const userId = Number(id);

  const { data: user, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USERS, userId],
    queryFn: () => getUserDetails(userId),
  });

  const memebrTier = "Gold Memebr";

  return (
    <>
      <div className="grid md:grid-cols-10 lg:grid-cols-18 gap-4">
        <div className="md:col-span-10 bg-gray-200 rounded-lg py-5 px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 md:h-22 md:w-22 border-2 border-accent-100 rounded-full bg-gray-400"></div>
              <div className="md:pl-4.5">
                {!isLoading ? (
                  <p className="text-gray-1100 text-base md:text-lg font-medium">
                    {user?.first_name || "-"} {user?.last_name || "-"}
                  </p>
                ) : (
                  <div className="bg-gray-700 h-5 animate-pulse w-28 rounded" />
                )}

                {!isLoading ? (
                  <p className="mt-1 text-gray-1000 text-xs md:text-sm">
                    {user?.email || "-"}
                  </p>
                ) : (
                  <div className="bg-gray-700 h-4 animate-pulse w-36 mt-1 rounded" />
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1 py-1 mt-4.5 md:mt-0">
                {memebrTier === "Gold Memebr" ? (
                  <GoldMemberIcon />
                ) : memebrTier === "Basic Memeber" ? (
                  <BasicMemberIcon />
                ) : (
                  <BusinessMemberIcon />
                )}
                <p className="text-black text-xs">{memebrTier}</p>
              </div>

              <div className="mt-3 flex items-center gap-1">
                <p className="text-gray-900 text-xs">Sign up Date: </p>
                <p className="text-gray-1100 text-xs">
                  {formatDate(user?.date_joined ?? "-")}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-1">
                <p className="text-gray-900 text-xs">Last Active timestamp: </p>
                <p className="text-gray-1100 text-xs">
                  {formatDate(user?.last_login ?? "-")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 h-32 md:h-full">
          <TotalTopupCard />
        </div>
        <div className="md:col-span-4 h-32 md:h-full">
          <TripsDoneCard />
        </div>
      </div>

      <ClientInfoCard
        data={user ?? null}
        isLoading={isLoading}
        className="mt-5"
      />
    </>
  );
};
export default ProfileDetails;

import GoldMemberIcon from "public/icons/diamonds.svg";
import BasicMemberIcon from "public/icons/layers.svg";
import BusinessMemberIcon from "public/icons/badge.svg";
import TotalTopupCard from "./TotalTopupCard";
import TripsDoneCard from "./TripsDoneCard";
import ClientInfoCard from "./ClientInfoCard";

const ProfileDetails = () => {
  const memebrTier = "Gold Memebr";

  return (
    <>
      <div className="grid md:grid-cols-10 lg:grid-cols-18 gap-4">
        <div className="md:col-span-10 bg-gray-200 rounded-lg py-5 px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 md:h-22 md:w-22 border-2 border-accent-100 rounded-full bg-gray-400"></div>
              <div className="md:pl-4.5">
                <p className="text-gray-1100 text-lg font-medium">Sam Perry</p>
                <p className="mt-1 text-gray-1000 text-sm">
                  Samperry1998@gmail.com
                </p>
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
                <p className="text-gray-1100 text-xs">11 Jan 2025</p>
              </div>

              <div className="mt-3 flex items-center gap-1">
                <p className="text-gray-900 text-xs">Last Active timestamp: </p>
                <p className="text-gray-1100 text-xs">12 Jan 2025</p>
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

      <ClientInfoCard className="mt-5" />
    </>
  );
};
export default ProfileDetails;

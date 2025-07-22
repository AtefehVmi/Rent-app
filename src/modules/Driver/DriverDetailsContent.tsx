import GoldMemberIcon from "public/icons/diamonds.svg";
import BasicMemberIcon from "public/icons/layers.svg";
import BusinessMemberIcon from "public/icons/badge.svg";
import DriverInfoCard from "./DriverInfoCard";

const DriverDetailsContent = () => {
  const memebrTier = "Gold Memebr";

  return (
    <div>
      <div className="bg-gray-200 rounded-lg py-5 px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex items-center gap-4.5">
            <div className="h-16 md:h-22 w-16 md:w-22 border-2 border-accent-100 rounded-full bg-gray-400"></div>

            <div>
              <p className="text-gray-1100 text-base md:text-lg font-medium">
                Sam Perry
              </p>
              <p className="mt-1 text-gray-1000 text-xs md:text-sm">
                Samperry1998@gmail.com
              </p>
            </div>
          </div>

          <div className="mt-4.5 md:mt-0">
            <div className="flex items-center gap-1 py-1">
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

      <DriverInfoCard className="mt-4" />
    </div>
  );
};
export default DriverDetailsContent;

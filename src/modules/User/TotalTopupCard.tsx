import cn from "@/utils/cn";
import ArrowIcon from "public/icons/arrow-down-right.svg";

const TotalTopupCard = () => {
  const percentage = -89;

  return (
    <div className="rounded-lg bg-accent-100 py-3 px-4 flex flex-col h-full relative overflow-hidden">
      <div className="rounded-full w-[188px] h-[188px] bg-white/10 absolute -right-[90px] -bottom-[90px]"></div>
      <div className="rounded-full w-[126px] h-[126px] bg-white/20 absolute -right-[56px] -bottom-[56px]"></div>

      <p className="text-white text-base grow">Total Top Up</p>

      <div className="flex items-center justify-between">
        <p className="text-xl font-black text-white">$456.876</p>

        <div className="flex items-center gap-1">
          <div className="bg-white rounded-md h-5 w-5 flex items-center justify-center">
            <div
              className={cn(
                "bg-danger rounded-full h-3 w-3 flex items-center justify-center",
                percentage < 0
                  ? "bg-danger"
                  : percentage > 0
                  ? "bg-success"
                  : "bg-gray-1000"
              )}
            >
              <ArrowIcon
                className={cn("h-2 w-2 my-0.5", percentage > 0 && "-rotate-90")}
              />
            </div>
          </div>

          <p className="text-white font-medium text-sm">{percentage}%</p>
        </div>
      </div>
    </div>
  );
};
export default TotalTopupCard;

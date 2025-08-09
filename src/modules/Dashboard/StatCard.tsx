import cn from "@/utils/cn";
import React from "react";

type Props = {
  title: string;
  count: number;
  percent: number;
  chartData: { month: string; usage: number }[];
};

const StatCard: React.FC<Props> = ({ title, count, percent, chartData }) => {
  return (
    <div className="bg-primary-50 rounded-lg p-4 flex items-end justify-between">
      <div>
        <p className="text-primary-200 text-xs">{title}</p>
        <p className="mt-1 text-black font-black text-base">{count}</p>

        <div className="mt-2 py-2 flex items-center gap-2">
          <div
            className={cn(
              "rounded-md w-5 h-5",
              percent > 0
                ? "text-[#198754]"
                : percent < 0
                ? "text-danger"
                : "text-gray-1000"
            )}
          >
            <div
              className={cn(
                "rounded-2xl h-3 w-3",
                percent > 0
                  ? "text-[#2FA766]"
                  : percent < 0
                  ? "text-danger/25"
                  : ""
              )}
            ></div>
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
};
export default StatCard;

import cn from "@/utils/cn";
import React from "react";
import ArrowIcon from "public/icons/arrow-up.svg";
import AreaLineChart from "@/components/AreaLineChart";

type Props = {
  title: string;
  count: number;
  percent: number;
  chartData: { month: string; usage: number }[];
};

const StatCard: React.FC<Props> = ({ title, count, percent, chartData }) => {
  return (
    <div className="relative bg-primary-50 rounded-lg p-4 flex items-end justify-between overflow-hidden">
      <div className="bg-[#D5D5D51F] w-48 h-48 rounded-full absolute -top-24 -right-24"></div>
      <div className="bg-[#D5D5D533] w-32 h-32 rounded-full absolute -top-16 -right-16"></div>

      <div>
        <p className="text-primary-200 text-xs">{title}</p>
        <p className="mt-1 text-black font-black text-base">{count}</p>

        <div className="mt-2 py-2 flex items-center gap-2">
          <div
            className={cn(
              "rounded-md w-5 h-5 flex items-center justify-center",
              percent > 0
                ? "bg-[#198754]"
                : percent < 0
                ? "bg-danger"
                : "bg-gray-900"
            )}
          >
            <div
              className={cn(
                "rounded-2xl h-3 w-3 flex items-center justify-center",
                percent > 0
                  ? "bg-[#2FA766]"
                  : percent < 0
                  ? "bg-[#EE4E5D]"
                  : "bg-primary-100"
              )}
            >
              {percent > 0 ? (
                <ArrowIcon className="m-0.5" />
              ) : percent < 0 ? (
                <ArrowIcon className="m-0.5 rotate-90" />
              ) : (
                <p className="text-gray-1000">-</p>
              )}
            </div>
          </div>

          <p
            className={cn(
              "text-[10px] font-semibold",
              percent > 0
                ? "text-[#2FA766]"
                : percent < 0
                ? "text-[#EE4E5D]"
                : "text-gray-1000"
            )}
          >
            {percent > 0 ? "+" : ""}
            {percent}%
          </p>
        </div>
      </div>
      <AreaLineChart
        tooltipColor={
          percent > 0
            ? "bg-[#0AA37F]/15"
            : percent < 0
            ? "bg-[#EE4E5D]/15"
            : "bg-[#C8C8C8]/15"
        }
        data={chartData}
        color={percent > 0 ? "#198754" : percent < 0 ? "#DC3545" : "#929292"}
      />
    </div>
  );
};
export default StatCard;

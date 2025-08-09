"use client";

import React from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

type CustomTooltipProps = {
  active?: boolean;
  payload?: any[];
  label?: any;
  tooltipColor?: string;
};

const CustomTooltip = ({
  active,
  payload,
  tooltipColor = "bg-[#C8C8C8]/75",
}: CustomTooltipProps) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className={`${tooltipColor}`}
      style={{
        pointerEvents: "none",
        boxShadow: "none",
        color: "inherit",
      }}
    >
      <p>{`$${payload[0].value}`}</p>
    </div>
  );
};

const AreaLineChart = ({
  data,
  color,
  tooltipColor = "text-[#C8C8C8]/75",
}: {
  data: any[];
  color: string;
  tooltipColor?: string;
}) => {
  return (
    <ResponsiveContainer width={190} height={64}>
      <AreaChart data={data}>
        <Tooltip content={<CustomTooltip tooltipColor={tooltipColor} />} />
        <Area
          type="monotone"
          dataKey="usage"
          stroke={color}
          fill="url(#customColor)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaLineChart;

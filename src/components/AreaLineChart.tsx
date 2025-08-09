"use client";

import React from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

const AreaLineChart = ({
  data,
  color,
  tooltipColor = "text-[#C8C8C8]/75",
}: {
  data: any[];
  color: string;
  tooltipColor: string;
}) => {
  return (
    <ResponsiveContainer width={190} height={64}>
      <AreaChart data={data}>
        <Tooltip
        // style={{
        //   padding: "5px 10px",
        //   borderRadius: 4,
        //   color: "#000",
        //   boxShadow: "none",
        //   pointerEvents: "none",
        // }}
        />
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

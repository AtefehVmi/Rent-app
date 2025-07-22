"use client";

import React, { useState } from "react";
import SearchIcon from "public/icons/search.svg";
import Autocomplete from "@/components/Autocomplete";
import SearchInput from "@/components/SearchInput";
import cn from "@/utils/cn";

type Options = {
  label: string;
  value: string;
};

type Props = { title: string; options?: Options[] };

const Heading: React.FC<Props> = ({ title, options }) => {
  const [option, setOption] = useState(options?.[0]);

  return (
    <div className="flex items-center justify-between w-full">
      <p className="text-black text-base font-medium hidden md:block">
        {title}
      </p>
      <div className="flex items-center gap-2 w-full md:w-fit">
        <SearchInput
          className={cn(!option ? "w-full" : "w-1/2", "md:w-[149px]")}
          placeholder="Search"
          endAdornment={
            <div className="flex items-center gap-2">
              <div className="bg-primary-100 h-5 w-px"></div>
              <SearchIcon />
            </div>
          }
        />
        {options?.length && option && (
          <Autocomplete
            className="w-1/2 md:w-[110px]"
            options={options}
            value={option.value}
            onChange={setOption}
          />
        )}
      </div>
    </div>
  );
};
export default Heading;

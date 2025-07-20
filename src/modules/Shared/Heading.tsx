"use client";

import React, { useState } from "react";
import SearchIcon from "public/icons/search.svg";
import Autocomplete from "@/components/Autocomplete";
import SearchInput from "@/components/SearchInput";
import BurgerMenuIcon from "public/icons/menu-burger.svg";
import BurgerMenu from "./BurgerMenu";

type Options = {
  label: string;
  value: string;
};

type Props = { title: string; options: Options[]; onGoingFilter?: boolean };

const Heading: React.FC<Props> = ({ title, options, onGoingFilter }) => {
  const [option, setOption] = useState(options[0]);

  return (
    <div className="flex items-center justify-between w-full">
      <p className="text-black text-base font-medium">{title}</p>
      <div className="flex items-center gap-2">
        <SearchInput
          className="w-[149px]"
          placeholder="Search"
          endAdornment={
            <div className="flex items-center gap-2">
              <div className="bg-primary-100 h-5 w-px"></div>
              <SearchIcon />
            </div>
          }
        />
        <Autocomplete
          className="w-[110px]"
          options={options}
          value={option.value}
          onChange={setOption}
        />

        {onGoingFilter && <BurgerMenu />}
      </div>
    </div>
  );
};
export default Heading;

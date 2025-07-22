"use client";

import { Combobox } from "@headlessui/react";
import { useState, useMemo } from "react";
import ChevronDownIcon from "public/icons/caret-down.svg";

type Option = {
  label: string;
  value: string;
  icon?: React.ReactNode;
};

type Props = {
  options: Option[];
  className?: string;
  value: string;
  onChange: (value: Option) => void;
};

const Autocomplete = ({ options, className = "", value, onChange }: Props) => {
  const selectedOption = useMemo(
    () => options.find((o) => o.value === value) || options[0],
    [options, value]
  );

  const [query, setQuery] = useState("");

  const filteredOptions = useMemo(() => {
    return query === ""
      ? options
      : options.filter((option) =>
          option.label.toLowerCase().includes(query.toLowerCase())
        );
  }, [query, options]);

  return (
    <Combobox value={selectedOption} onChange={onChange}>
      {({ open }) => (
        <div className={`relative ${className}`}>
          <Combobox.Input
            className="w-full bg-white border border-primary-200 rounded-md px-3 py-2 text-sm text-primary-200"
            displayValue={(option: Option) => option?.label}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Combobox.Button className="absolute inset-y-0 right-0 flex items-center pr-2">
            <ChevronDownIcon
              className={`transform transition-transform duration-200 bg-white ${
                open ? "rotate-180" : "rotate-0"
              }`}
            />
          </Combobox.Button>

          {filteredOptions.length > 0 && (
            <Combobox.Options className="absolute z-40 w-[140px] mt-1 whitespace-nowrap bg-white border border-gray-200 rounded-lg shadow-md max-h-60 overflow-auto text-sm right-0">
              {filteredOptions.map((option) => (
                <Combobox.Option
                  key={option.value}
                  value={option}
                  className={({ active }) =>
                    `cursor-pointer px-4 py-2 ${
                      active ? "bg-gray-400 text-gray-1000" : "text-gray-900"
                    }`
                  }
                >
                  <span className="flex items-center gap-2">
                    {option.icon && option.icon}
                    {option.label}
                  </span>
                </Combobox.Option>
              ))}
            </Combobox.Options>
          )}
        </div>
      )}
    </Combobox>
  );
};

export default Autocomplete;

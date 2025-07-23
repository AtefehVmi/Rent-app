"use client";

import { MuiTelInput } from "mui-tel-input";

type PhoneInputProps = {
  value: string;
  onChange: (value: string) => void;
};

const PhoneInput = ({ value, onChange }: PhoneInputProps) => {
  return (
    <div className="mt-6 w-full">
      <label className="block text-base text-gray-1100 mb-2">
        Phone number
      </label>
      <MuiTelInput
        value={value}
        onChange={onChange}
        defaultCountry="US"
        fullWidth
        sx={{
          mt: 0,
          "& .MuiOutlinedInput-root": {
            height: 49,
            borderRadius: "6px",
            fontSize: "13px",
            borderColor: "#E6E6E6",
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#0AA37F7D",
            },
            // Focus state
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#0AA37FBD",
              boxShadow: "0 0 0 1px #0AA37FBD",
            },
            "&.Mui-disabled": {
              backgroundColor: "#F2F2F2",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#E6E6E6",
              },
            },
          },
          "& .MuiInputBase-input": {
            padding: "8px 12px",
          },
        }}
      />
    </div>
  );
};

export default PhoneInput;

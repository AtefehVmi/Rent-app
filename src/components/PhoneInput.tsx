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
          },
          "& .MuiInputBase-input": {
            padding: "8px 12px",
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E6E6E6",
          },
        }}
      />
    </div>
  );
};

export default PhoneInput;

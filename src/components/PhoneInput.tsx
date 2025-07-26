"use client";

import { MuiTelInput } from "mui-tel-input";
import { SxProps } from "@mui/material/styles";
import cn from "@/utils/cn";

type PhoneInputProps = {
  value?: string;
  onChange?: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
  className?: string;
};

const inputStyles: SxProps = {
  mt: 0,
  "& .MuiOutlinedInput-root": {
    height: 49,
    borderRadius: "6px",
    fontSize: "13px",
    backgroundColor: "transparent",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#E6E6E6",
    },
    "&.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#0AA37F7D !important",
    },
    "&:hover": {
      boxShadow: "0 0 0 1px #0AA37F7D",
    },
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
    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
      borderColor: "#FF4D4F",
    },
  },
  "& .MuiInputBase-input": {
    padding: "8px 12px",
  },
};

const PhoneInput = ({
  value,
  onChange,
  error = false,
  disabled = false,
  className,
  ...rest
}: PhoneInputProps) => {
  return (
    <div className={cn("w-full", className)}>
      <label className="block text-base text-gray-1100 mb-2">
        Phone number
      </label>
      <MuiTelInput
        {...rest}
        value={value}
        onChange={onChange}
        defaultCountry="US"
        fullWidth
        disabled={disabled}
        error={error}
        sx={inputStyles}
      />
    </div>
  );
};

export default PhoneInput;

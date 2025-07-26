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
  description?: string;
};

const inputStyles: SxProps = {
  mt: 0,
  "& .MuiOutlinedInput-root": {
    height: 49,
    borderRadius: "6px",
    fontSize: "13px",
    backgroundColor: "transparent",
    transition: "all 0.2s ease",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#E6E6E6",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#0AA37F7D !important",
    },
    "&:hover": {
      boxShadow: "0 0 0 1px #0AA37F7D",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#0AA37FBD !important",
    },
    "&.Mui-focused": {
      boxShadow: "0 0 0 1px #0AA37FBD",
    },
    "&.Mui-disabled": {
      backgroundColor: "#F2F2F2",
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "#E6E6E6",
      },
    },
    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
      borderColor: "#FF4D4F !important",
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
}: PhoneInputProps) => {
  return (
    <div className={cn("w-full", className)}>
      <label className="block text-base text-gray-1100 mb-2">
        Phone number
      </label>
      <MuiTelInput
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

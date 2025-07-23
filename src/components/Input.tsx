"use client";

import React, { ReactNode, Ref, useState } from "react";
import { Field, Input, Description, Label } from "@headlessui/react";
import cn from "@/utils/cn";
import DangerIcon from "public/icons/danger.svg";

type CustomProps = {
  ref?: Ref<HTMLInputElement>;
  error?: boolean;
  // success?: boolean;
  fullWidth?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: React.ReactNode;
  label?: string;
  description?: string | React.ReactNode;
  allocateSpaceForDescription?: boolean;
  inputColor?: boolean;
};

export type InputTextProps = CustomProps &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>;

const InputText = (props: InputTextProps) => {
  const {
    className,
    disabled,
    fullWidth,
    error,
    // success,
    label,
    description,
    startAdornment,
    endAdornment,
    allocateSpaceForDescription = false,
    onFocus,
    onBlur,
    inputColor,
    ...rest
  } = props;

  const [focus, setFocus] = useState(false);

  const handleFocusChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(true);
    onFocus?.(event);
  };

  const handleBlurChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(false);
    onBlur?.(event);
  };

  const classes = {
    root: cn(
      "flex flex-col gap-2 text-black",
      fullWidth && "w-full",
      focus ? "text-gray-1100" : "text-gray-1100",
      className
    ),
    label: cn(
      "text-base text-gray-1100"
      // success && "text-others-o9"
    ),
    description: cn(
      "text-sm font-normal",
      error && "text-danger",
      // success && "text-others-o9",
      description ? "visible" : "invisible"
    ),
    inputWrapper: cn(
      "relative flex justify-center items-center py-6 rounded-lg",
      // focus && "border-white"
      error
        ? "border-gray-400"
        : focus
        ? "border-[#0AA37FBD]"
        : "border-gray-400",
      inputColor ? "bg-gray-200 border-0" : "bg-transparent border"
    ),
    input: cn(
      "px-3 w-full h-full absolute text-sm rounded-lg",
      "outline-none",
      "hover:ring-2 hover:ring-[#0AA37F7D]",
      "focus:ring-2 focus:ring-[#0AA37FBD] focus:ring-offset-0",
      disabled ? "bg-[#F2F2F2] text-neutral-700" : "bg-transparent",
      startAdornment && "pl-10",
      endAdornment && "pr-9",
      error && "border-error-main"
    ),
    startAdornment:
      "absolute z-10 left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6",

    endAdornment: cn(
      "absolute right-2"
      // error && "text-others-o10",
      // success && "text-others-o9"
    ),
  };

  return (
    <Field className={classes.root}>
      {label && <Label className={classes.label}>{label}</Label>}
      <div className={classes.inputWrapper}>
        <span className={classes.startAdornment}>
          {startAdornment && startAdornment}
        </span>
        <Input
          type="text"
          className={classes.input}
          disabled={disabled}
          onFocus={handleFocusChange}
          onBlur={handleBlurChange}
          {...rest}
        />
        <span className={classes.endAdornment}>
          {endAdornment && endAdornment}
        </span>
      </div>
      {(allocateSpaceForDescription || description) && (
        <Description className={classes.description}>
          <div className="flex items-center gap-2">
            {error && <DangerIcon className="w-4 h-4 text-error-main" />}
            {description ? description : "allocateSpaceForDescription"}
          </div>
        </Description>
      )}
    </Field>
  );
};

export default InputText;

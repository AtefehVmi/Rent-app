"use client";

import React, { Ref, useState, useEffect, useRef, useMemo } from "react";
import { Field, Input, Description, Label } from "@headlessui/react";
import EyeIcon from "public/icons/eye.svg";
import cn from "@/utils/cn";
import ClosedEyeIcon from "public/icons/closed-eye.svg";

type Strength = "Weak" | "Normal" | "Strong";

type CustomProps = {
  ref?: Ref<HTMLInputElement>;
  error?: boolean;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  label?: string;
  description?: string | React.ReactNode;
  allocateSpaceForDescription?: boolean;
  labelAdorment?: React.ReactNode;
  paddingY?: "py-4" | "py-5" | "py-6";
  searchBar?: boolean;
  labelBg?: string;
  success?: boolean;
  value?: string;
};

export type InputTextProps = CustomProps &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>;

const PasswordInput = (props: InputTextProps) => {
  const {
    className,
    disabled,
    fullWidth,
    error,
    label,
    description,
    startAdornment,
    endAdornment,
    labelAdorment,
    success,
    allocateSpaceForDescription = false,
    onFocus,
    onBlur,
    paddingY = "py-7",
    searchBar = false,
    labelBg,
    value = "",
    ...rest
  } = props;

  const [focus, setFocus] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const onToggle = () => {
    setIsOpen((isOpen) => !isOpen);
  };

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
      focus ? "text-gray-1100" : "text-gray-1000",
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
      "relative flex justify-center items-center py-6 rounded-lg border",
      // focus && "border-white"
      error
        ? "border-gray-400"
        : focus
        ? "border-[#0AA37FBD]"
        : "border-gray-400"
      //   inputColor ? "bg-gray-200 border-0" : "bg-transparent border"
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
      <div className="relative">
        {label && <Label className={classes.label}>{label}</Label>}
        <div className={cn(classes.inputWrapper, "mt-1.5")}>
          <span className={classes.startAdornment}>
            {startAdornment && startAdornment}
          </span>

          <Input
            autoComplete={"new-password"}
            ref={inputRef}
            type={isOpen ? "text" : "password"}
            className={classes.input}
            value={value}
            disabled={disabled}
            onFocus={handleFocusChange}
            onBlur={handleBlurChange}
            {...rest}
          />

          <span className={classes.endAdornment}>
            <span className="select-none">
              {isOpen ? (
                <EyeIcon
                  className="cursor-pointer text-gray-700 hover:text-gray-900"
                  onClick={onToggle}
                />
              ) : (
                <ClosedEyeIcon
                  className="cursor-pointer text-gray-700 hover:text-gray-900"
                  onClick={onToggle}
                />
              )}
            </span>
            {endAdornment && endAdornment}
          </span>
        </div>
      </div>
      {(allocateSpaceForDescription || description) && (
        <Description className={classes.description}>
          {description ? description : "allocateSpaceForDescription"}
        </Description>
      )}
    </Field>
  );
};

export default PasswordInput;

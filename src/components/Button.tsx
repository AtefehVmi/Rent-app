import Link, { LinkProps } from "next/link";
import React from "react";
import { UrlObject } from "url";
import cn from "@/utils/cn";
import Loader from "./Loader";

type Url = string | UrlObject;

type CustomProps = {
  variant?: "primary" | "outlined" | "secondary";
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  Icon?: React.ElementType;
  children?: React.ReactNode;
  RightIcon?: React.ElementType;
};

// Define the props for the anchor tag
type AnchorProps = CustomProps & Omit<LinkProps, keyof CustomProps | "href">;

// Define the props for the button tag
type ButtonProps = CustomProps &
  Omit<React.ComponentProps<"button">, keyof CustomProps>;

// Define the conditional props type
type PropsType =
  | ({ href: Url } & AnchorProps) // If href is provided, only AnchorProps are allowed
  | ({ href?: undefined } & ButtonProps); // If href is undefined, only ButtonProps are allowed

const Button = ({
  href,
  variant = "primary",
  className,
  Icon,
  RightIcon,
  children,
  loading,
  disabled,
  ...props
}: PropsType) => {
  const baseStyle =
    "flex items-center justify-center gap-2.5 cursor-pointer text-center text-sm leading-4 disabled:cursor-default";

  const variantStyle = cn(
    variant === "primary" &&
      "bg-black text-white hover:shadow-button disabled:bg-gray-500 disabled:text-gray-900 disabled:cursor-not-allowed rounded py-2.5 px-6",
    variant === "outlined" &&
      "bg-white border border-black hover:shadow-button disabled:bg-gray-500 disabled:text-gray-900 disabled:cursor-not-allowed rounded disabled:border-gray-900 py-2.5 px-6",
    variant === "secondary" &&
      "bg-accent-100 border border-accent-100 text-white hover:shadow-button disabled:bg-gray-500 disabled:text-gray-900 disabled:cursor-not-allowed rounded disabled:border-gray-900 py-2.5 px-6"
  );

  const isDisabled = loading || disabled;

  if (href) {
    return (
      <Link
        href={href}
        className={cn(baseStyle, variantStyle, className)}
        {...(props as AnchorProps)}
      >
        {Icon && <Icon />}
        {children}
        {RightIcon && <RightIcon />}
      </Link>
    );
  }

  return (
    <button
      className={cn(baseStyle, variantStyle, className)}
      disabled={isDisabled}
      {...(props as ButtonProps)}
    >
      {Icon && <Icon />}
      {children}
      {RightIcon && <RightIcon />}
      {loading && <Loader />}
    </button>
  );
};

export default Button;

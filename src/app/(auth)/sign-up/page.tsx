"use client";

import Button from "@/components/Button";
import InputText from "@/components/Input";
import PhoneInput from "@/components/PhoneInput";
import Link from "next/link";
import LogoIcon from "public/icons/logo.svg";
import { useState } from "react";

const SignUpPage = () => {
  const [phone, setPhone] = useState("");

  return (
    <form className="flex items-center h-screen">
      <div className="w-[560px] mx-auto">
        <LogoIcon />

        <div className="mt-12">
          <p className="text-black font-bold text-lg">
            Lets get started with us
          </p>
          <p className="text-gray-900 text-sm">
            Please Enter your personal information.
          </p>

          <div className="grid grid-cols-2 gap-[18px]">
            <InputText
              label="First name"
              className="mt-6 w-full"
              placeholder="Enter First name"
            />
            <InputText
              label="Last name"
              className="mt-6 w-full"
              placeholder="Enter Last name"
            />
            <InputText
              label="Email"
              className="mt-6 w-full"
              placeholder="Enter Email"
            />
            <PhoneInput value={phone} onChange={setPhone} />
            <InputText
              label="Password"
              className="mt-6 w-full col-span-2"
              placeholder="Enter Password"
            />
          </div>

          <div className="flex items-center justify-between mt-8">
            <Link
              href={"/login"}
              className="text-gray-1100 text-sm font-medium"
            >
              Already have an account ?
              <span className="text-accent-100 text-gr underline underline-offset-2 cursor-pointer">
                {" "}
                Login
              </span>
            </Link>

            <Button>Sign Up</Button>
          </div>
        </div>
      </div>
    </form>
  );
};
export default SignUpPage;

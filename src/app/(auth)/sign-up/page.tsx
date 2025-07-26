"use client";

import Button from "@/components/Button";
import InputText from "@/components/Input";
import PhoneInput from "@/components/PhoneInput";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import LogoIcon from "public/icons/logo.svg";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

export const signUpSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.email({ message: "Invalid email address" }),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^\+?[0-9\s\-]{10,15}$/, "Invalid phone number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignUpFormData = z.infer<typeof signUpSchema>;

const SignUpPage = () => {
  const [phone, setPhone] = useState("");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
    trigger,
  } = useForm<SignUpFormData>({ resolver: zodResolver(signUpSchema) });

  const onSubmit: SubmitHandler<SignUpFormData> = async (data) => {};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex items-center h-screen"
    >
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
            <PhoneInput className="mt-6" value={phone} onChange={setPhone} />
            <InputText
              label="Password"
              className="mt-6 w-full col-span-2"
              placeholder="Enter Password"
            />
          </div>

          <div className="flex items-center justify-between mt-8">
            <div className="text-gray-1100 text-sm font-medium">
              Already have an account ?{" "}
              <Link href={"/login"}>
                <button className="text-accent-100 text-gr underline underline-offset-2 cursor-pointer">
                  Login
                </button>
              </Link>
            </div>

            <Button>Sign Up</Button>
          </div>
        </div>
      </div>
    </form>
  );
};
export default SignUpPage;

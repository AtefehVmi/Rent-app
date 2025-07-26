"use client";

import Button from "@/components/Button";
import InputText from "@/components/Input";
import Link from "next/link";
import LogoIcon from "public/icons/logo.svg";
import z, { email } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const loginSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginSchema = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
    trigger,
  } = useForm<LoginSchema>({ resolver: zodResolver(loginSchema) });

  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {};
  const values = watch();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex items-center h-screen"
    >
      <div className="w-[560px] mx-auto">
        <LogoIcon />

        <div className="mt-12 flex flex-col gap-6">
          <p className="text-black font-bold text-lg">Welcome back!</p>

          <InputText
            error={!!errors.email?.message}
            description={errors.email?.message}
            value={values.email}
            {...register("email")}
            onChange={({ target: { value } }) => {
              setValue("email", value);
              trigger("email");
            }}
            label="Email"
            className="w-full"
            placeholder="Enter Email"
          />
          <InputText
            error={!!errors.password?.message}
            description={errors.password?.message}
            value={values.password}
            {...register("password")}
            onChange={({ target: { value } }) => {
              setValue("password", value);
              trigger("password");
            }}
            label="Password"
            className="w-full"
            placeholder="Enter Password"
          />

          <div className="flex items-center justify-between mt-8">
            <div className="text-gray-1100 text-sm font-medium">
              Don’t have an account?{" "}
              <Link href={"/sign-up"}>
                <button className="text-accent-100 text-gr underline underline-offset-2 cursor-pointer">
                  Sign up
                </button>
              </Link>
            </div>

            <Button>Log in</Button>
          </div>
        </div>
      </div>
    </form>
  );
};
export default LoginPage;

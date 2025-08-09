"use client";

import Button from "@/components/Button";
import InputText from "@/components/Input";
import Link from "next/link";
import LogoIcon from "public/icons/logo.svg";
import z, { email } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useFetch from "@/hooks/useFetch";
import { login } from "@/services/api/auth";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { clientStorage } from "@/utils/clientStorage";
import PasswordInput from "@/components/PasswordInput";

const loginSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginSchema = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
    trigger,
    reset,
  } = useForm<LoginSchema>({ resolver: zodResolver(loginSchema) });

  const { loading, fetch: loginFetch } = useFetch(login, false, {
    toastOnError: true,
  });

  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
    try {
      const payload = {
        email: data.email,
        password: data.password,
      };

      const res = await loginFetch(payload);
      toast.success("Logged in successfully!");
      clientStorage.setToken(res.token);
      router.push("/");
      reset();
    } catch (error) {
      console.log("failed", error);
    }
  };
  const values = watch();

  return (
    <div className="flex items-center h-screen">
      <div className="w-[560px] mx-auto">
        <LogoIcon />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-12 flex flex-col gap-6"
        >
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
          <PasswordInput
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
                <button
                  type="button"
                  className="text-accent-100 text-gr underline underline-offset-2 cursor-pointer"
                >
                  Sign up
                </button>
              </Link>
            </div>

            <Button loading={loading} type="submit">
              Log in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default LoginPage;

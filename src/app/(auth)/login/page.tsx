import Button from "@/components/Button";
import InputText from "@/components/Input";
import Link from "next/link";
import LogoIcon from "public/icons/logo.svg";

const LoginPage = () => {
  return (
    <form className="flex items-center h-screen">
      <div className="w-[560px] mx-auto">
        <LogoIcon />

        <div className="mt-12">
          <p className="text-black font-bold text-lg">Welcome back!</p>

          <InputText
            label="Email"
            className="mt-6 w-full"
            placeholder="Enter Email"
          />
          <InputText
            label="Password"
            className="mt-6 w-full"
            placeholder="Enter Password"
          />

          <div className="flex items-center justify-between mt-8">
            <Link
              href={"/sign-up"}
              className="text-gray-1100 text-sm font-medium"
            >
              Don’t have an account?
              <span className="text-accent-100 text-gr underline underline-offset-2 cursor-pointer">
                Sign up
              </span>
            </Link>

            <Button>Log in</Button>
          </div>
        </div>
      </div>
    </form>
  );
};
export default LoginPage;

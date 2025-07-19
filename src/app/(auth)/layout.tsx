import Image from "next/image";
import AuthImage from "public/img/auth-image.jpg";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex">
      <div className="grow">{children}</div>
      <div className="max-h-full hidden lg:block md:w-[380px] lg:w-[500px] xl:w-[600px] 2xl:w-[700px] 3xl:w-[900px]">
        <Image
          className="h-screen w-full object-cover"
          src={AuthImage}
          alt="car-profile"
          quality={100}
          priority
        />
      </div>
    </div>
  );
}

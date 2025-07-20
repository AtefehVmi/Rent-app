"use client";

import Image from "next/image";
import UserImage from "public/img/user-image.png";
import DotsMenuIcon from "public/icons/menu-dots.svg";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

const pageTitles: Record<string, string> = {
  "/orders": "Order’s List",
  "/companys": "Company’s List",
  "/drivers": "Driver’s List",
  "/tickets": "Tickets",
  "/users": "User's List",
};

const Navbar = () => {
  const pathname = usePathname();

  const pageTitle = useMemo(() => {
    if (pathname.startsWith("/orders/") && pathname !== "/orders") {
      return "Order’s List > Order Details";
    }

    if (pathname.startsWith("/companys/") && pathname !== "/companys") {
      return "Company’s List > Company Details";
    }

    return pageTitles[pathname] || "Order’s List";
  }, [pathname]);

  return (
    <div className="h-18 w-full flex items-center justify-between border-b border-gray-400">
      <p className="text-black text-xl font-bold pl-5.5">{pageTitle}</p>
      <div className="flex items-center gap-8 pr-6">
        <div className="flex items-center gap-3">
          <Image quality={100} src={UserImage} alt="" />
          <div>
            <p className="text-black font-medium text-base">Brad Bond</p>
            <p className="text-xs text-gray-1000">Admin</p>
          </div>
        </div>

        <button className="cursor-pointer">
          <DotsMenuIcon />
        </button>
      </div>
    </div>
  );
};
export default Navbar;

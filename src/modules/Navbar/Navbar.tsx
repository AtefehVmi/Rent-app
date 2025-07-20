"use client";

import Image from "next/image";
import UserImage from "public/img/user-image.png";
import DotsMenuIcon from "public/icons/menu-dots.svg";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";

const baseTitles: Record<string, string> = {
  orders: "Order’s List",
  companys: "Company’s List",
  drivers: "Driver’s List",
  tickets: "Tickets",
  users: "User's List",
};

const Navbar = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pageTitle = useMemo(() => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return "Order’s List";

    const root = segments[0];
    const parts = [];

    if (baseTitles[root]) {
      parts.push(baseTitles[root]);
    } else {
      parts.push(root.charAt(0).toUpperCase() + root.slice(1));
    }

    if (root === "companys") {
      if (segments.length > 1) {
        parts.push("Company Details");
      }

      if (
        segments.length === 2 &&
        searchParams.get("tab") === "active_drivers"
      ) {
        parts.push("Active Drivers");
      }

      if (segments.length === 3) {
        parts.push("Active Drivers");
        parts.push("Driver’s Order");
      }
    } else if (root === "orders" && segments.length > 1) {
      parts.push("Order Details");
    }

    return parts.join(" > ");
  }, [pathname, searchParams]);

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

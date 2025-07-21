"use client";

import Image from "next/image";
import UserImage from "public/img/user-image.png";
import DotsMenuIcon from "public/icons/menu-dots.svg";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";

const Navbar = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pageTitle = useMemo(() => {
    const segments = pathname.split("/").filter(Boolean);
    const parts: string[] = [];

    const baseTitles: Record<string, string> = {
      dashboard: "Dashboard",
      users: "User’s List",
      drivers: "Driver’s List",
      companys: "Company’s List",
      orders: "Order’s List",
    };

    if (segments.length > 0) {
      const root = segments[0];
      const baseTitle =
        baseTitles[root] ||
        `${root.charAt(0).toUpperCase()}${root.slice(1)}’s List`;
      parts.push(baseTitle);

      for (let i = 1; i < segments.length; i++) {
        const detailsLabel =
          root === "users"
            ? "User Details"
            : root === "drivers"
            ? "Driver Details"
            : root === "orders"
            ? "Order Details"
            : root === "companys"
            ? "Company Details"
            : "Details";
        if (!parts.includes(detailsLabel)) {
          parts.push(detailsLabel);
        }
      }

      const tab = searchParams.get("tab");
      if (tab === "orders" && root === "drivers") {
        parts.push("Order’s List");
      }
      if (tab === "active_drivers" && root === "companys") {
        parts.push("Active Drivers");
      }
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

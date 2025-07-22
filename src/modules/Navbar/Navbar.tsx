"use client";

import Image from "next/image";
import UserImage from "public/img/user-image.png";
import DotsMenuIcon from "public/icons/menu-dots.svg";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import BurgerMenuIcon from "public/icons/menu-burger.svg";
import LogoImage from "public/icons/logo-black.svg";
import SidebarMenu from "../Sidebar/SidebarMenu";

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

      if (root === "companys") {
        if (segments.length >= 2) {
          parts.push("Company Details");

          if (segments.length === 3) {
            parts.push("Active Drivers");
            parts.push("Driver’s Order");
          } else {
            const tab = searchParams.get("tab");
            if (tab === "active_drivers") {
              parts.push("Active Drivers");
            } else if (tab) {
              parts.push(tab.charAt(0).toUpperCase() + tab.slice(1));
            }
          }
        }
      } else if (root === "drivers") {
        if (segments.length >= 2) {
          parts.push("Driver Details");
          const tab = searchParams.get("tab");
          if (tab) {
            parts.push(tab.charAt(0).toUpperCase() + tab.slice(1));
          }
        }
      } else {
        if (segments.length >= 2) {
          const detailsLabel =
            root === "users"
              ? "User Details"
              : root === "orders"
              ? "Order Details"
              : "Details";
          parts.push(detailsLabel);
        }

        const tab = searchParams.get("tab");
        if (tab) {
          parts.push(tab.charAt(0).toUpperCase() + tab.slice(1));
        }
      }
    }

    return parts.join(" > ");
  }, [pathname, searchParams]);

  return (
    <div className="relative h-18 w-full flex items-center justify-between border-b border-gray-400 py-2">
      <p className="text-black text-xl font-bold pl-5.5 hidden md:block">
        {pageTitle}
      </p>

      <div className="flex items-center gap-1 pl-2.5 md:hidden">
        <SidebarMenu />

        <LogoImage />
      </div>

      <div className="flex items-center gap-8 pr-2.5 md:pr-6">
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

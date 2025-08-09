"use client";

import React from "react";

import Logo from "public/icons/logo-white.svg";
import SidebarList from "./SidebarList";
import Link from "next/link";
import { usePathname } from "next/navigation";
import cn from "@/utils/cn";

const Sidebar = ({ className }: { className?: string }) => {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "h-fit md:min-h-screen md:max-h-screen w-full max-w-44 bg-black flex flex-col",
        className
      )}
    >
      <Link href={"/"} className="flex justify-center mt-8">
        <Logo className="my-3.25" />
      </Link>

      <nav className="px-[11px]">
        <ul className="mt-12 flex flex-col gap-1">
          {SidebarList.map((item) => (
            <li key={item.key}>
              <Link
                href={item.href}
                className={`flex items-center gap-2 px-[18px] py-2.5 cursor-pointer rounded-lg 
    ${
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(item.href))
        ? "bg-primary-200"
        : "hover:bg-primary-200"
    }`}
              >
                <item.src className="text-white" />
                <p className="text-primary-50 text-sm">{item.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;

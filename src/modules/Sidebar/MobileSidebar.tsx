"use client";

import React from "react";
import Logo from "public/icons/logo-white.svg";
import SidebarList from "./SidebarList";
import Link from "next/link";
import { usePathname } from "next/navigation";
import cn from "@/utils/cn";
import CrossIcon from "public/icons/cross.svg";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  className?: string;
  onClose?: () => void;
  isOpen: boolean;
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const sidebarVariants = {
  hidden: { x: "-100%" },
  visible: { x: 0 },
  exit: { x: "-100%" },
};

const MobileSidebar = ({ className, onClose, isOpen }: Props) => {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs flex"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={backdropVariants}
          onClick={onClose}
        >
          <motion.div
            className={cn(
              "h-full w-72 max-w-full bg-black flex flex-col",
              className
            )}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={sidebarVariants}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between py-2 px-5 border-b border-gray-1000">
              <Link href={"/"}>
                <Logo className="my-3.25" />
              </Link>
              <button onClick={onClose} className="cursor-pointer">
                <CrossIcon />
              </button>
            </div>

            <nav className="px-[11px] mt-8">
              <ul className="flex flex-col gap-1">
                {SidebarList.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2 px-[18px] py-2.5 cursor-pointer rounded-lg",
                        pathname.startsWith(item.href)
                          ? "bg-primary-200"
                          : "hover:bg-primary-200"
                      )}
                    >
                      <item.src />
                      <p className="text-primary-50 text-sm">{item.text}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;

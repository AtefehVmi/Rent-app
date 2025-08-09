"use client";

import { useEffect, useRef, useState } from "react";
import BurgerMenuIcon from "public/icons/menu-dots.svg";
import { useRouter } from "next/navigation";

const BurgerMenu = ({ userId, link }: { userId: string; link: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        statusRef.current &&
        !statusRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={statusRef} className="relative z-10">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="cursor-pointer relative"
      >
        <BurgerMenuIcon className="text-gray-700 hover:text-gray-1000" />
      </button>

      {isOpen && (
        <div className="z-10 absolute right-5 -top-1.5 w-[98px] shadow-dropdown rounded-lg bg-white">
          <button
            onClick={() => {
              router.push(link);
              setIsOpen(false);
            }}
            className="text-gray-900 text-sm py-2 px-2.5 cursor-pointer hover:bg-gray-100 hover:text-gray-1000 w-full text-left"
          >
            Orders
          </button>
        </div>
      )}
    </div>
  );
};

export default BurgerMenu;

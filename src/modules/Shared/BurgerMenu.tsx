"use client";

import { useEffect, useRef, useState } from "react";
import BurgerMenuIcon from "public/icons/menu-burger.svg";

const BurgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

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
    <div ref={statusRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer p-2.5 relative hover:bg-gray-400 rounded-lg"
      >
        <BurgerMenuIcon />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 w-[116px] shadow-dropdown rounded-lg z-[1000px] bg-white cursor-pointer hover:bg-gray-400">
          <p className="text-gray-900 text-sm py-2 px-2.5 hover:text-gray-1000">
            On Going Order
          </p>
        </div>
      )}
    </div>
  );
};
export default BurgerMenu;

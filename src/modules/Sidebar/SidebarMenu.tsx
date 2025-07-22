"use client";

import BurgerMenuIcon from "public/icons/menu-burger.svg";
import { useState } from "react";
import MobileSidebar from "./MobileSidebar";

const SidebarMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button className="cursor-pointer" onClick={() => setOpen(!open)}>
        <BurgerMenuIcon className="m-2.5" />
      </button>

      {open && (
        <MobileSidebar
          isOpen={open}
          onClose={() => setOpen(false)}
          className="absolute left-0 top-0 w-75 h-dvh"
        />
      )}
    </div>
  );
};
export default SidebarMenu;

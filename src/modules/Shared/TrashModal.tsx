"use client";

import React, { useEffect } from "react";
import cn from "@/utils/cn";
import { Dialog, DialogPanel } from "@headlessui/react";
import CrossIcon from "public/icons/cross-small.svg";
import TrashImage from "public/img/trash.png";
import Image from "next/image";
import Button from "@/components/Button";

type Props = {
  className?: string;
  open: boolean;
  onClose: () => void;
  title: string;
};

const TrashModal: React.FC<Props> = ({ className, open, onClose, title }) => {
  if (!open) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      transition
      className="z-50 fixed inset-0 flex w-screen items-center justify-center bg-black/40 backdrop-blur-xs transition duration-300 ease-out data-[closed]:opacity-0"
    >
      <DialogPanel
        as="form"
        className={cn(
          "max-w-91 lg:w-full",
          "bg-white border border-black/10 rounded-xl shadow-dropdown",
          className
        )}
      >
        <div className="flex items-center justify-end px-4 py-3">
          <div
            onClick={onClose}
            className="rounded-full shadow-modal-button cursor-pointer"
          >
            <CrossIcon className="m-2.75" />
          </div>
        </div>

        <div className="mt-13.5 flex flex-col items-center justify-center">
          <div className="bg-danger/10 rounded-full">
            <Image
              src={TrashImage}
              alt="delete"
              quality={100}
              className="m-3.25"
            />
          </div>
          <p className="text-base text-gray-1100 mt-6">
            Do you want to delete this {title}?
          </p>
        </div>

        <div className="mt-12 border-t border-primary-50 p-6 flex items-center gap-2.5">
          <Button variant="outlined" onClick={onClose} className="w-1/2">
            No, cancel
          </Button>
          <Button variant="secondary" className="w-1/2">
            Yes, delete
          </Button>
        </div>
      </DialogPanel>
    </Dialog>
  );
};

export default TrashModal;

"use client";

import React, { useEffect, useState } from "react";
import cn from "@/utils/cn";
import { Dialog, DialogPanel } from "@headlessui/react";
import CrossIcon from "public/icons/cross-small.svg";
import TrashImage from "public/img/trash.png";
import Image from "next/image";
import Button from "@/components/Button";
import InputText from "@/components/Input";

type Props = {
  className?: string;
  open: boolean;
  onClose: () => void;
};

const EmailModal: React.FC<Props> = ({ className, open, onClose }) => {
  if (!open) return null;
  const [email, setEmail] = useState("");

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
          "w-80 md:w-91",
          "bg-white border border-black/10 rounded-xl shadow-dropdown",
          className
        )}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-gray-1100 font-medium text-sm">
            Enter your mobile phone number
          </p>
          <div
            onClick={onClose}
            className="rounded-full shadow-modal-button cursor-pointer"
          >
            <CrossIcon className="m-2.75" />
          </div>
        </div>

        <div className="mt-4">
          <InputText
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            label="Email"
            placeholder="Enter Email"
            className="px-4.75"
          />

          <div className="mt-8 border-t border-primary-50 p-6 flex items-center gap-2.5">
            <Button onClick={onClose} className="w-1/2" variant="outlined">
              Cancel
            </Button>
            <Button className="w-1/2" variant="secondary">
              Continue
            </Button>
          </div>
        </div>
      </DialogPanel>
    </Dialog>
  );
};

export default EmailModal;

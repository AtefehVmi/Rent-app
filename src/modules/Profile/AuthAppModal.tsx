"use client";

import React, { useState } from "react";
import cn from "@/utils/cn";
import { Dialog, DialogPanel } from "@headlessui/react";
import CrossIcon from "public/icons/cross-small.svg";
import Button from "@/components/Button";
import { QRCodeSVG } from "qrcode.react";
import InputText from "@/components/Input";

type Props = {
  className?: string;
  open: boolean;
  onClose: () => void;
  qrCodeValue: string;
};

const AuthAppModal: React.FC<Props> = ({
  className,
  open,
  onClose,
  qrCodeValue,
}) => {
  const [code, setCode] = useState("");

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
          "w-80 md:w-91",
          "bg-white border border-black/10 rounded-xl shadow-dropdown",
          className
        )}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-gray-1100 font-medium text-sm">
            Setup app based Authentication
          </p>
          <div
            onClick={onClose}
            className="rounded-full shadow-modal-button cursor-pointer"
          >
            <CrossIcon className="m-2.75" />
          </div>
        </div>

        <div>
          <div className="mt-4 px-6 flex justify-center">
            <div className="border-4 border-accent-100 rounded-xl p-2.25">
              <QRCodeSVG value={qrCodeValue} size={160} />
            </div>
          </div>

          <div className="mt-6">
            <p className="text-gray-800 text-xs text-center">
              or copy this code to your app:
            </p>
            <p className="mt-1 text-gray-1100 text-sm font-medium">
              {qrCodeValue}
            </p>
          </div>

          <InputText
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="mt-6 px-4.75"
            label="Authentication Code"
            placeholder="Enter Authentication Code"
          />
        </div>

        <div className="border-t border-primary-50 p-6 mt-8 flex items-center gap-2.5">
          <Button onClick={onClose} className="w-1/2" variant="outlined">
            Cancel
          </Button>
          <Button className="w-1/2" variant="secondary">
            Continue
          </Button>
        </div>
      </DialogPanel>
    </Dialog>
  );
};

export default AuthAppModal;

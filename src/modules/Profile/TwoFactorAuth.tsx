"use client";

import { useState } from "react";
import FactorAuthCard from "./FactorAuthCard";
import AuthAppIcon from "public/icons/auth-app.svg";
import EmailIcon from "public/icons/mail.svg";
import AuthAppModal from "./AuthAppModal";
import EmailModal from "./EmailModal";

const TwoFactorAuth = () => {
  const [selected, setSelected] = useState("auth");
  const [openModal, setOpenModal] = useState<"auth" | "email" | null>(null);
  const [qrCodeValue, setQrCodeValue] = useState("");

  //   useEffect(() => {
  //     if (openModal === "auth") {
  //       fetch("/api/2fa/qr-code")
  //         .then((res) => res.json())
  //         .then((data) => setQrCodeValue(data.qrCodeUri))
  //         .catch(() => setQrCodeValue(""));
  //     }
  //   }, [openModal]);

  const handleSelect = (method: "auth" | "email") => {
    setSelected(method);
    setOpenModal(method);
  };

  const closeModal = () => setOpenModal(null);

  return (
    <div className="border border-primary-50 rounded-lg p-4">
      <div>
        <p className="text-gray-1100 text-sm font-medium">
          Two-Factor Authentication (2FA)
        </p>
        <p className="mt-2 text-gray-1000 text-xs">
          Add a layer of protection to your account
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-8">
        <FactorAuthCard
          Icon={AuthAppIcon}
          name="Authenticator App"
          security="MORE SECURE"
          securityClassName="text-[#198754]"
          value="auth"
          nameAttr="2fa"
          checked={selected === "auth"}
          onChange={setSelected}
          onSelect={() => handleSelect("auth")}
        />

        <FactorAuthCard
          Icon={EmailIcon}
          name="Email"
          security="LESS SECURE"
          securityClassName="text-[#DC3545]"
          value="email"
          nameAttr="2fa"
          checked={selected === "email"}
          onChange={setSelected}
          onSelect={() => handleSelect("email")}
        />
      </div>

      {openModal === "auth" && (
        <AuthAppModal
          qrCodeValue={qrCodeValue}
          open={true}
          onClose={closeModal}
        />
      )}
      {openModal === "email" && <EmailModal open={true} onClose={closeModal} />}
    </div>
  );
};

export default TwoFactorAuth;

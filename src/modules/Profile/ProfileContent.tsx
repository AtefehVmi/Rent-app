"use client";

import Button from "@/components/Button";
import InputText from "@/components/Input";
import PhoneInput from "@/components/PhoneInput";
import { useState } from "react";

const ProfileContent = () => {
  const [phone, setPhone] = useState("");

  return (
    <form>
      <div className="grid md:grid-cols-2 gap-y-6 gap-x-4.5">
        <InputText placeholder="Enter First name" label="First name" />
        <InputText placeholder="Enter Last name" label="Last name" />
        <InputText placeholder="Enter Email" label="Email" />
        <PhoneInput value={phone} onChange={setPhone} />
      </div>

      <div className="flex items-center justify-end mt-8">
        <Button variant="secondary">Save Change</Button>
      </div>
    </form>
  );
};
export default ProfileContent;

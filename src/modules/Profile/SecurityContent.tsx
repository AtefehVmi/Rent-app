import Button from "@/components/Button";
import InputText from "@/components/Input";
import PhoneInput from "@/components/PhoneInput";
import TwoFactorAuth from "./TwoFactorAuth";
import PasswordInput from "@/components/PasswordInput";

const SecurityContent = () => {
  return (
    <>
      {" "}
      <form>
        <div className="grid md:grid-cols-3 gap-y-6 gap-x-4.5">
          <PasswordInput
            placeholder="Enter current password"
            label="Current Password"
          />
          <PasswordInput
            placeholder="Enter new password"
            label="New Password"
          />
          <PasswordInput
            placeholder="Enter current new password"
            label="Current New Password"
          />
        </div>

        <div className="flex items-center justify-end mt-8">
          <Button variant="secondary">Save Change</Button>
        </div>

        <TwoFactorAuth />
      </form>
    </>
  );
};
export default SecurityContent;

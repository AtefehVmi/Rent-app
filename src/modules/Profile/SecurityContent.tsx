import Button from "@/components/Button";
import InputText from "@/components/Input";
import PhoneInput from "@/components/PhoneInput";

const SecurityContent = () => {
  return (
    <form>
      <div className="grid md:grid-cols-2 gap-y-6 gap-x-4.5">
        <InputText
          placeholder="Enter current password"
          label="Current Password"
        />
        <InputText placeholder="Enter new password" label="New Password" />
        <InputText
          placeholder="Enter current new password"
          label="Current New Password"
          className="md:col-span-2"
        />
      </div>

      <div className="flex items-center justify-end mt-8">
        <Button variant="secondary">Save Change</Button>
      </div>
    </form>
  );
};
export default SecurityContent;

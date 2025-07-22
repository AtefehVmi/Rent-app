import InputText from "@/components/Input";

const DriverContent = () => {
  return (
    <div className="grid md:grid-cols-2 gap-3">
      <InputText inputColor label="Name" />
      <InputText inputColor label="Last Name" />
      <InputText inputColor label="Driver Id" />
      <InputText inputColor label="Code" />
      <InputText inputColor label="Gender" />
      <InputText inputColor label="Date of Birth" />
      <InputText inputColor label="Email" />
      <InputText inputColor label="Phone number" />
    </div>
  );
};
export default DriverContent;

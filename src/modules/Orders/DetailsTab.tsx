import InputText from "@/components/Input";

const DetailsTab = () => {
  return (
    <div className="grid md:grid-cols-2 gap-3">
      <InputText inputColor label="Order ID" />
      <InputText inputColor label="Status Badge" />
      <InputText inputColor label="Timestamps - Pickup" />
      <InputText inputColor label="Timestamps - Completion" />
      <InputText inputColor label="User ID" />
      <InputText inputColor label="Driver ID" />
      <InputText inputColor label="Vehicle" />
      <InputText inputColor label="Rate" />
    </div>
  );
};
export default DetailsTab;

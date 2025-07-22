import InputText from "@/components/Input";
import cn from "@/utils/cn";

const DriverInfoCard = ({ className }: { className?: string }) => {
  return (
    <div className={cn(className, "border border-gray-200 rounded-lg p-6")}>
      <p className="text-gray-1100 font-bold text-base md:text-xl">
        Driver Information
      </p>

      <div className="mt-8 flex flex-col gap-8 md:grid grid-cols-3 gap-x-4 gap-y-6">
        <InputText inputColor={true} readOnly label="Driver ID" />
        <InputText inputColor={true} readOnly label="Status" />
        <InputText inputColor={true} readOnly label="Account Tier" />
        <InputText inputColor={true} readOnly label="Lifetime Trip" />
        <InputText
          inputColor={true}
          readOnly
          label="Vehicle(Model-Year-Color)"
        />
        <InputText inputColor={true} readOnly label="Phone number" />
        <InputText
          inputColor={true}
          readOnly
          label="Email"
          className="col-span-3"
        />
      </div>
    </div>
  );
};
export default DriverInfoCard;

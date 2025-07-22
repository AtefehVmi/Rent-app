import InputText from "@/components/Input";
import cn from "@/utils/cn";

const ClientInfoCard = ({ className }: { className?: string }) => {
  return (
    <div className={cn(className, "border border-gray-200 rounded-lg p-6")}>
      <p className="text-gray-1100 font-bold text-xl">Client Information</p>

      <div className="mt-8 grid md:grid-cols-3 gap-x-4 gap-y-6">
        <InputText inputColor={true} readOnly label="Code" />
        <InputText inputColor={true} readOnly label="ID" />
        <InputText inputColor={true} readOnly label="Gender" />
        <InputText inputColor={true} readOnly label="Date of birth" />
        <InputText inputColor={true} readOnly label="Email" />
        <InputText inputColor={true} readOnly label="Phone number" />
      </div>
    </div>
  );
};
export default ClientInfoCard;

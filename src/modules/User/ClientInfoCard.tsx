import InputText from "@/components/Input";
import SkeletonField from "@/components/SkeletonField";
import { UserDetails } from "@/schema/userSchema";
import cn from "@/utils/cn";

const ClientInfoCard = ({
  className,
  isLoading,
  data,
}: {
  className?: string;
  isLoading: boolean;
  data: UserDetails | null;
}) => {
  return (
    <div className={cn(className, "border border-gray-200 rounded-lg p-6")}>
      <p className="text-gray-1100 font-bold text-xl">Client Information</p>

      {isLoading ? (
        <div className="mt-8 grid md:grid-cols-3 gap-x-4 gap-y-6">
          <SkeletonField label="Code" />
          <SkeletonField label="ID" />
          <SkeletonField label="Email" />
          <SkeletonField label="Phone number" />
        </div>
      ) : (
        <div className="mt-8 grid md:grid-cols-3 gap-x-4 gap-y-6">
          <InputText inputColor={true} readOnly label="Code" />
          <InputText value={data?.id} inputColor={true} readOnly label="ID" />
          <InputText
            value={data?.email}
            inputColor={true}
            readOnly
            label="Email"
          />
          <InputText
            value={data?.phone_number}
            inputColor={true}
            readOnly
            label="Phone number"
          />
        </div>
      )}
    </div>
  );
};
export default ClientInfoCard;

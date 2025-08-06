import InputText from "@/components/Input";
import SkeletonField from "@/components/SkeletonField";
import { Driver } from "@/schema/driverSchema";
import cn from "@/utils/cn";

const DriverInfoCard = ({
  className,
  isLoading,
  data,
}: {
  className?: string;
  isLoading: boolean;
  data: Driver | null;
}) => {
  return (
    <div className={cn(className, "border border-gray-200 rounded-lg p-6")}>
      <p className="text-gray-1100 font-bold text-base md:text-xl">
        Driver Information
      </p>

      {isLoading ? (
        <div className="mt-8 flex flex-col gap-8 md:grid grid-cols-2 gap-x-4 gap-y-4">
          <SkeletonField label="Driver ID" />
          <SkeletonField label="Status" />
          <SkeletonField label="Account Tier" />
          <SkeletonField label="Lifetime Trip" />
          <SkeletonField label="Vehicle(Model-Year-Color)" />
          <SkeletonField label="Phone number" />
          <SkeletonField label="Email" className="col-span-2" />
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-8 md:grid grid-cols-2 gap-x-4 gap-y-4">
          <InputText
            value={data?.id}
            inputColor={true}
            readOnly
            label="Driver ID"
          />
          <InputText
            value={data?.is_online ? "Online" : "Offline"}
            inputColor={true}
            readOnly
            label="Status"
          />
          <InputText inputColor={true} readOnly label="Account Tier" />
          <InputText inputColor={true} readOnly label="Lifetime Trip" />
          <InputText
            value={data?.current_vehicle ?? "-"}
            inputColor={true}
            readOnly
            label="Vehicle(Model-Year-Color)"
          />
          <InputText
            value={data?.user?.phone_number}
            inputColor={true}
            readOnly
            label="Phone number"
          />
          <InputText
            value={data?.user?.email}
            inputColor={true}
            readOnly
            label="Email"
            className="col-span-2"
          />
        </div>
      )}
    </div>
  );
};
export default DriverInfoCard;

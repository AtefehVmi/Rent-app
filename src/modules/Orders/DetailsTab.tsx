import InputText from "@/components/Input";
import SkeletonField from "@/components/SkeletonField";
import { Order } from "@/schema/orderSchema";

const DetailsTab = ({
  data,
  isLoading,
}: {
  data?: Order | null;
  isLoading: boolean;
}) => {
  const loading = isLoading || !data;

  if (loading)
    return (
      <div className="grid lg:grid-cols-2 gap-3">
        <SkeletonField label="Order ID" />
        <SkeletonField label="Status Badge" />
        <SkeletonField label="Timestamps - Pickup" />
        <SkeletonField label="Timestamps - Completion" />
        <SkeletonField label="User ID" />
        <SkeletonField label="Driver ID" />
        <SkeletonField label="Vehicle" />
        <SkeletonField label="Rate" />
      </div>
    );

  return (
    <div className="grid lg:grid-cols-2 gap-3">
      <InputText inputColor readOnly label="Order ID" value={data?.id} />
      <InputText
        inputColor
        readOnly
        label="Status Badge"
        value={data?.status}
      />
      <InputText
        inputColor
        readOnly
        label="Timestamps - Pickup"
        value={data?.started_at}
      />
      <InputText
        inputColor
        readOnly
        label="Timestamps - Completion"
        value={data?.ended_at}
      />
      <InputText
        inputColor
        readOnly
        label="User ID"
        value={data?.customer?.id}
      />
      <InputText
        inputColor
        readOnly
        label="Driver ID"
        value={data?.driver?.id}
      />
      <InputText inputColor readOnly label="Vehicle" value={data?.vehicle} />
      <InputText
        inputColor
        readOnly
        label="Rate"
        value={data?.customer_rating}
      />
    </div>
  );
};

export default DetailsTab;

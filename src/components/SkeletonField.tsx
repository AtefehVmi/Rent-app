const SkeletonField = ({
  label,
  className,
}: {
  className?: string;
  label: string;
}) => (
  <div className={className}>
    <label className="mb-2 block text-base text-gray-1100">{label}</label>
    <div className="h-12 rounded-md bg-gray-200 animate-pulse" />
  </div>
);

export default SkeletonField;

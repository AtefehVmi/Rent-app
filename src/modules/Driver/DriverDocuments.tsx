import { useState } from "react";
import InputFile from "@/components/InputFile";
import cn from "@/utils/cn";
import { Driver } from "@/schema/driverSchema";

const DriverDocuments = ({
  className,
  isLoading,
  data,
}: {
  className?: string;
  isLoading: boolean;
  data: Driver | null;
}) => {
  const [fileRegistration, setFileRegistration] = useState<File | null>(null);
  const [fileBusiness, setFileBusiness] = useState<File | null>(null);
  const [fileID, setFileID] = useState<File | null>(null);

  return (
    <div className={cn("border border-gray-200 rounded-lg p-6", className)}>
      <p className="text-base text-gray-1100 font-bold">Documents</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <InputFile
          variant="secondary"
          label="Registration Excerpt"
          name="registration"
          value={
            data?.documents?.driver?.toString() ??
            fileRegistration?.name ??
            "Choose file to upload"
          }
          onChange={(e) => {
            if (e.currentTarget.files?.[0]) {
              setFileRegistration(e.currentTarget.files[0]);
            }
          }}
        />

        <InputFile
          variant="secondary"
          label="Business License"
          name="business"
          value={
            data?.documents?.license ??
            fileBusiness?.name ??
            "Choose file to upload"
          }
          onChange={(e) => {
            if (e.currentTarget.files?.[0]) {
              setFileBusiness(e.currentTarget.files[0]);
            }
          }}
        />

        <InputFile
          variant="secondary"
          label="ID"
          name="id"
          value={
            data?.documents?.identification ??
            fileID?.name ??
            "Choose file to upload"
          }
          onChange={(e) => {
            if (e.currentTarget.files?.[0]) {
              setFileID(e.currentTarget.files[0]);
            }
          }}
        />
      </div>
    </div>
  );
};

export default DriverDocuments;

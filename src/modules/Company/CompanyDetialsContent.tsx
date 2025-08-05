"use client";

import InputText from "@/components/Input";
import SkeletonField from "@/components/SkeletonField";
import { QUERY_KEYS } from "@/constants/keys";
import { Company } from "@/schema/companySchema";
import { getCompanyDetails } from "@/services/api/company";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CompanyImage from "public/img/company-image.jpg";

const CompanyDetailsContent = () => {
  const pathname = usePathname();

  const id = pathname.split("/").pop();
  const companyId = Number(id);

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.COMPANY_DETAILS,
    queryFn: () => getCompanyDetails(companyId),
  });

  const loading = isLoading || !data;

  return (
    <>
      <div className="bg-gray-200 rounded-lg w-full py-5 px-6 flex items-center gap-4.5">
        <div className="relative w-[88px] h-[88px] rounded-full overflow-hidden border-2 border-accent-100">
          <Image
            src={CompanyImage}
            alt="Company Logo"
            fill
            quality={100}
            className="object-cover"
          />
        </div>

        <div>
          {loading ? (
            <div className="bg-gray-700 h-5 w-14 animate-pulse"></div>
          ) : (
            <p className="text-gray-1100 font-medium text-lg">{data?.name}</p>
          )}
          {loading ? (
            <p className="mt-1 bg-gray-700 h-4 w-36 animate-pulse"></p>
          ) : (
            <p className="mt-1 text-gray-1000 text-sm">
              Samperry1998@gmail.com
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-gray-200 p-6">
        <p className="text-gray-1100 font-bold text-base md:text-xl">
          Information Company
        </p>

        <div className="mt-6">
          {loading ? (
            <>
              <div className="grid md:grid-cols-3 gap-4">
                <SkeletonField label="Company's Name" />
                <SkeletonField label="Company's ID" />
                <SkeletonField label="Type" />
                <SkeletonField label="Phone number" />
              </div>
            </>
          ) : (
            <>
              <div className="grid md:grid-cols-3 gap-4">
                <InputText
                  readOnly
                  value={data?.name}
                  inputColor={true}
                  label="Company's Name"
                />
                <InputText
                  value={data?.id}
                  readOnly
                  inputColor={true}
                  label="Company's ID"
                />
                <InputText
                  readOnly
                  value={data?.company_type}
                  inputColor={true}
                  label="Type"
                />
                <InputText
                  value={data?.tel_number}
                  readOnly
                  inputColor={true}
                  label="Phone number"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CompanyDetailsContent;

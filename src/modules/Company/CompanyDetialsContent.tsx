import InputText from "@/components/Input";
import Image from "next/image";
import CompanyImage from "public/img/company-image.jpg";

const CompanyDetailsContent = () => {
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
          <p className="text-gray-1100 font-medium text-lg">Amazon</p>
          <p className="mt-1 text-gray-1000 text-sm">Samperry1998@gmail.com</p>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-gray-200 p-6">
        <p className="text-gray-1100 font-bold text-base md:text-xl">
          Information Company
        </p>

        <div className="mt-6">
          <div className="grid md:grid-cols-3 gap-4">
            <InputText inputColor={true} label="Company's Name" />
            <InputText inputColor={true} label="Brand" />
            <InputText inputColor={true} label="Type" />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <InputText inputColor={true} label="Staff No" />
            <InputText inputColor={true} label="Partner Tier" />
          </div>
        </div>
      </div>
    </>
  );
};

export default CompanyDetailsContent;

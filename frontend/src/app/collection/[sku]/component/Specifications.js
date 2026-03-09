import Image from "next/image";
import { specImageItems } from "../../item";

export default function Specifications({ item }) {
  const first = specImageItems[0];
  return (
    <>
      <div className="w-[95%] p-4 sm:p-8 bg-secondary-fff my-6 sm:my-10 rounded-[20px] place-self-center flex flex-col gap-4 sm:gap-8">
        <h4 className="text-[18px] md:text-[22px] xl:text-[24px] font-[500] text-primary-000 font-montserrat">
          Specifications
        </h4>
        <div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full rounded-[20px] border-1 border-secondary-e6e xl:gap-0 py-6 sm:p-[28px] justify-between divide-x divide-gray-200 xl:flex">
            {item.specs.map((spec, index) => (
              <div
                className="flex flex-col items-center flex-1 gap-2 xl:gap-4"
                key={index}
              >
                <div className="rounded-full mb-4 sm:mb-0 border-1 border-[#616161] w-fit p-4">
                  {spec.icon}
                </div>
                <p className="text-[12px] md:text-[13px] xl:text-[14px] font-[400] text-[#616161]">
                  {spec.label}
                </p>
                <p className="text-[14px] md:text-[15px] xl:text-[16px] font-[500] text-primary-1a1">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          {item.isChromaFlex ? (
            <div className="flex flex-col gap-14 sm:flex-row mt-10 sm:gap-4 xl:gap-10 w-full">
              {specImageItems.map((specItem, index) => {
                const label =
                  item.type === "Neo80"
                    ? specItem.label.neo
                    : specItem.label.hyperline;

                return (
                  <div
                    key={index}
                    className="flex flex-col items-start w-full sm:max-w-[50%]"
                  >
                    <div className="w-full h-[400px] overflow-hidden rounded-[20px]">
                      <Image
                        src={specItem.img}
                        alt={label}
                        className="w-full h-full object-cover object-[50%_40%]"
                      />
                    </div>
                    <h5 className="mt-6 text-[18px] md:text-[19px] xl:text-[20px] font-[500] text-primary-333">
                      {label}
                    </h5>
                    <p className="mt-1 text-[12px] md:text-[13px] xl:text-[14px] font-[400] text-primary-333">
                      {specItem.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-14 sm:flex-row mt-10 sm:gap-4 xl:gap-10 w-full">
              <div className="flex flex-col items-start w-full sm:max-w-[50%]">
                <div className="w-full h-[400px] overflow-hidden rounded-[20px]">
                  <Image
                    src={first.img}
                    alt={first.label}
                    className="w-full h-full object-cover object-[50%_40%]"
                  />
                </div>
                <h5 className="mt-6 text-[18px] md:text-[19px] xl:text-[20px] font-[500] text-primary-333">
                  {item.type === "Neo80"
                    ? first.label.neo
                    : first.label.hyperline}
                </h5>
                <p className="mt-1 text-[12px] md:text-[13px] xl:text-[14px] font-[400] text-primary-333">
                  {first.desc}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

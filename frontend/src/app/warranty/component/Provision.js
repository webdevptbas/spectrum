import { IoShieldCheckmarkOutline, IoClose } from "react-icons/io5";
import { FaCheckSquare, FaBan } from "react-icons/fa";
import { excludedItems, includedItems } from "./item";

export default function Provision() {
  return (
    <div className="w-[95%] bg-secondary-e6e rounded-[20px] p-3 sm:p-[42px] place-self-center">
      <div className="flex flex-col items-center">
        <p className="text-[12px] font-[400] text-primary-333 sm:text-[16px]">
          Here’s what’s covered and what’s not.
        </p>
        <h2 className="text-[30px] font-[400] text-primary-000 pt-4 pb-4 text-center leading-[46px] flex items-center gap-4 sm:text-[36px]">
          <IoShieldCheckmarkOutline />
          Included in Warranty
        </h2>
        <p className="text-[12px] font-[400] text-primary-1a1 text-center sm:text-[16px]">
          Our warranty covers specific manufacturing defects.
          <br />
          Below is a quick breakdown of what’s covered and why.
        </p>
      </div>
      <div className="grid grid-cols-1 mt-6 place-items-center bg-secondary-fff border-1 border-secondary-e6e rounded-[20px] p-6 gap-6 drop-shadow-xl sm:grid-cols-2 sm:mt-10 sm:p-10 sm:gap-10">
        {includedItems.map((info, index) => (
          <div
            className="flex flex-col w-full bg-none"
            style={{ borderColor: "#E6E6E6" }}
            key={index}
          >
            <div className="flex gap-2 flex-row items-center">
              <FaCheckSquare className="fill-[#78C841]" />
              <p className="text-[14px] font-[400] text-primary-333 text-start sm:text-[18px]">
                {info.title}
              </p>
            </div>
            <p className="text-[12px] font-[400] text-primary-666 text-start mt-2 sm:mt-4 sm:text-[14px]">
              {info.desc}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center mt-6 sm:mt-16">
        <h2 className="text-[30px] font-[400] text-primary-000 pt-4 pb-4 text-center leading-[46px] flex items-center gap-4 sm:text-[36px]">
          <FaBan className="fill-[#E62727]" />
          Exclusions and Limitations
        </h2>
        <p className="text-[12px] font-[400] text-primary-1a1 text-center sm:text-[16px]">
          Not all damages are covered under our warranty.
          <br />
          Below is a quick breakdown of what’s excluded and why.
        </p>
      </div>
      <div className="grid grid-cols-1 mt-6 place-items-center bg-secondary-fff border-1 border-secondary-e6e rounded-[20px] p-6 gap-6 drop-shadow-xl sm:grid-cols-2 sm:mt-10 sm:p-10 sm:gap-10">
        {excludedItems.map((info, index) => (
          <div
            className="flex flex-col w-full bg-none"
            style={{ borderColor: "#E6E6E6" }}
            key={index}
          >
            <div className="flex gap-2 flex-row items-center">
              <IoClose className="fill-[#E62727]" />
              <p className="text-[14px] font-[400] text-primary-333 text-start sm:text-[18px]">
                {info.title}
              </p>
            </div>
            <p className="text-[12px] font-[400] text-primary-666 text-start mt-2 sm:mt-4 sm:text-[14px]">
              {info.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

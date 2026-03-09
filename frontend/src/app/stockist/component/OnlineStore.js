import {
  MdOutlineShoppingBag,
  MdArrowForward,
  MdLocalPhone,
} from "react-icons/md";
import topedIcon from "../../../images/topedIcon.png";
import Image from "next/image";

export default function OnlineStore() {
  return (
    <>
      <div className="flex flex-col gap-10 place-self-center my-10 sm:my-20 sm:flex-row sm:gap-0">
        <div className="toped flex flex-col gap-7">
          <div className="text-[14px] font-[400] text-[#616161] flex place-self-center gap-2 items-center md:text-[16px] xl:text-[18px]">
            <Image src={topedIcon} alt="Tokopedia" width={28} height={28} />{" "}
            Tokopedia
          </div>
          <h5 className="text-[16px] font-[500] text-primary-1a1 place-self-center md:text-[18px] xl:text-[20px]">
            Bos Sepeda
          </h5>
          <p className="text-[12px] font-[400] text-[#616161] max-w-[70%] place-self-center text-center md:text-[13px] xl:text-[14px]">
            Our official store at Tokopedia for all your cycling needs and more.
          </p>
          <div className="flex items-center gap-2 text-green-500 place-self-center text-[12px] font-[400] md:text-[13px] xl:text-[14px]">
            Shop Now <MdArrowForward className="fill-green-500" />
          </div>
        </div>
        <div className="bar border-1 border-[#616161]/10 mx-16" />
        <div className="contact flex flex-col gap-7">
          <div className="text-[14px] font-[400] text-[#616161] flex place-self-center gap-2 items-center md:text-[16px] xl:text-[18px]">
            <MdLocalPhone className="fill-red-500 text-[20px] sm:text-[28px]" />{" "}
            Contact
          </div>
          <h5 className="text-[16px] font-[500] text-primary-1a1 place-self-center md:text-[18px] xl:text-[20px]">
            Bos Sepeda
          </h5>
          <p className="text-[12px] font-[400] text-[#616161] max-w-[70%] place-self-center text-center md:text-[13px] xl:text-[14px]">
            Contact us directly for questions, ordering, or bicycle consultation
            assistance.
          </p>
          <div className="flex items-center gap-2 place-self-center text-[12px] font-[400] text-primary-000 md:text-[13px] xl:text-[14px]">
            Chat Via Whatsapp <MdArrowForward />
          </div>
        </div>
      </div>
    </>
  );
}

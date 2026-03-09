import { BlandInfoNoBorder } from "@/component/Card";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { PiNotepad, PiCertificate } from "react-icons/pi";
import { GiSandsOfTime } from "react-icons/gi";

export default function WhatIsWarranty() {
  const valueItems = [
    {
      icon: <IoShieldCheckmarkOutline className="fill-black" size={42} />,
      title: "Coverage",
      desc: "Warranty applies to manufacturing defects only, excluding accidental damage or misuse.",
    },
    {
      icon: <PiNotepad className="fill-black" size={42} />,
      title: "How to claim warranty",
      desc: "Send your purchase proof and defect photos to our support team. We'll assist you with the claim.",
    },
    {
      icon: <GiSandsOfTime className="fill-black" size={42} />,
      title: "Claim Process",
      desc: "A straightforward and transparent process making your warranty claim quick, easy, and hassle-free.",
    },
    {
      icon: <PiCertificate className="fill-black" size={42} />,
      title: "Quality Assurance",
      desc: "Our warranty reflects our commitment to quality and ensures your peace of mind.",
    },
  ];
  return (
    <div className="w-[95%] bg-background rounded-[20px] sm:p-[42px] mt-10 mb-10 sm:mt-20 sm:mb-20 place-self-center">
      <div className="flex flex-col items-center">
        <h2 className="text-[30px] sm:text-[36px] font-[400] text-primary-000">
          What is a Warranty?
        </h2>
        <p className="text-[12px] sm:text-[16px] font-[400] text-primary-666 pt-4 pb-4 text-center sm:leading-[24px]">
          A warranty is our commitment to protect your investment by providing
          <br />
          repair or replacement services for manufacturing defects within a
          specified period.
        </p>
      </div>
      <div className="grid grid-cols-2 mt-6 gap-4 place-items-center sm:gap-6 sm:grid-cols-4 sm:mt-10 sm:mx-10">
        {valueItems.map((info, index) => (
          <BlandInfoNoBorder
            key={index}
            icon={info.icon}
            title={info.title}
            desc={info.desc}
          />
        ))}
      </div>
    </div>
  );
}

import { BlackIconInfoCard } from "@/component/Card";
import { PiCouch, PiFire, PiDna, PiLeaf } from "react-icons/pi";
import { IoTelescope } from "react-icons/io5";
import { LiaRunningSolid } from "react-icons/lia";

export default function WhyChooseUs() {
  const whyItems = [
    {
      icon: <PiCouch className="fill-white" size={22} />,
      title: "Designed Around You",
      desc: "Created with your comfort and lifestyle in mind.",
    },
    {
      icon: <IoTelescope className="fill-white" size={22} />,
      title: "Vision Beyond Limits",
      desc: "Technology that enhances your sight in every moment.",
    },
    {
      icon: <LiaRunningSolid className="fill-white" size={22} />,
      title: "Movement Made Easy",
      desc: "Frames that adapt seamlessly to your active days.",
    },
    {
      icon: <PiFire className="fill-white" size={22} />,
      title: " Empower Your Confidence",
      desc: "Gear that fuels your courage and ambition.",
    },
    {
      icon: <PiDna className="fill-white" size={22} />,
      title: "Backed by Innovation",
      desc: "Evolving to bring you the latest in eyewear tech.",
    },
    {
      icon: <PiLeaf className="fill-white" size={22} />,
      title: " Sustainable Quality",
      desc: "Committed to durability and eco-friendly materials.",
    },
  ];
  return (
    <div className="w-[95%] rounded-[20px] py-6 xl:py-[42px]">
      <div className="flex flex-col items-center">
        <h2 className="text-[30px] font-[400] text-primary-000 pt-10 pb-4 text-center leading-[46px] md:text-[34px] xl:text-[36px]">
          Why Choose Us
        </h2>
        <p className="text-[12px] font-[400] text-primary-1a1 text-center md:text-[14px] xl:text-[16px]">
          At Spectrum, we don’t just make eyewear we build performance gear for
          people who move with purpose. Here’s why athletes, explorers, and
          everyday adventurers choose us:
        </p>
      </div>
      <div className="grid grid-cols-2 grid-rows-3 mt-6 gap-4 place-items-center lg:grid-cols-3 lg:grid-rows-2 lg:mt-10 lg:gap-6">
        {whyItems.map((info, index) => (
          <BlackIconInfoCard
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

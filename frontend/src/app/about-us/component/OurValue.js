import { BlandInfo } from "@/component/Card";
import { RiLightbulbLine } from "react-icons/ri";
import { BsLightning } from "react-icons/bs";
import { PiTarget } from "react-icons/pi";
import { ImEarth } from "react-icons/im";

export default function OurValue() {
  const valueItems = [
    {
      icon: <RiLightbulbLine className="fill-black" size={22} />,
      title: "Innovation",
      desc: "We push boundaries with technology and design to create eyewear.",
    },
    {
      icon: <BsLightning className="fill-black" size={22} />,
      title: "Performance",
      desc: "Our gear boosts vision and comfort for every athlete and adventurer.",
    },
    {
      icon: <PiTarget className="fill-black" size={22} />,
      title: "Confidence",
      desc: "We empower you with gear that builds confidence and focus.",
    },
    {
      icon: <ImEarth className="fill-black" size={22} />,
      title: "Community",
      desc: "We support a passionate community embracing challenges and growth.",
    },
  ];
  return (
    <div className="w-[95%] bg-background rounded-[20px] p-4 sm:p-[42px]">
      <div className="flex flex-col items-center">
        <p className="text-[14px] font-[500] text-primary-666 sm:text-[18px]">
          Our Values
        </p>
        <h2 className="text-[30px] font-[400] text-primary-000 pt-4 pb-4 text-center leading-[46px] sm:text-[36px]">
          Innovation That
          <br />
          <span> Performs With Confidence</span>
        </h2>
        <p className="text-[12px] font-[400] text-primary-1a1 text-center sm:text-[16px]">
          We’re driven by principles that ensure quality, innovation, and trust
          in every pair we create.
        </p>
      </div>
      <div className="grid grid-cols-2 mt-6 mx-2 gap-2 place-items-center h-fit sm:grid-cols-4 sm:mt-10">
        {valueItems.map((info, index) => (
          <BlandInfo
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

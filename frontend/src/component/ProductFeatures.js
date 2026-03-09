import { FaRegCompass, FaRunning } from "react-icons/fa";
import { GiCycling } from "react-icons/gi";
import { IoGlasses } from "react-icons/io5";
import { InfoCard } from "./Card";

export default function ProductFeatures() {
  const infoItems = [
    {
      icon: <FaRunning className="fill-black" size={18} />,
      title: "Sport Runner",
      desc: "Run with confidence using ultra-light frames built for speed and comfort",
    },
    {
      icon: <GiCycling className="fill-black" size={18} />,
      title: "Cycling Pro",
      desc: "Stay ahead with sleek aerodynamic eyewear designed for clear vision on every ride.",
    },
    {
      icon: <IoGlasses className="fill-black" size={18} />,
      title: "ChromaFlex Vision",
      desc: "Adaptive lenses that adjust instantly to shifting light for perfect clarity.",
    },
    {
      icon: <FaRegCompass className="fill-black" size={18} />,
      title: "Outdoor Explorer",
      desc: "From sunrise hikes to sunset strolls, enjoy the view in every condition.",
    },
  ];

  return (
    <>
      <div className="pt-10 pb-12">
        <div>
          <h1 className="flex font-[500] text-[30px] text-primary-1a1 place-self-center md:text-[34px] lg:text-[36px] xl:text-[44px]">
            Stay Sharp, Stay Fast.
          </h1>
          <p className="flex font-[400] text-[12px] text-primary-666 place-self-center md:text-[13px] lg:text-[14px] xl:text-[16px]">
            Chromaflex adapts to light so you can focus on your run.
          </p>
        </div>
        <div className="grid grid-cols-2 mt-10 w-[95%] place-self-center gap-2 place-items-center lg:grid lg:grid-cols-4 xl:gap-6">
          {infoItems.map((info, index) => (
            <InfoCard
              key={index}
              icon={info.icon}
              title={info.title}
              desc={info.desc}
            />
          ))}
        </div>
      </div>
    </>
  );
}

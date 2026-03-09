import Image from "next/image";
import ourMission from "../../../images/our-mission.jpg";

export default function OurMission() {
  return (
    <div className="w-[95%] bg-background min-h-[60vh] rounded-[20px] p-4 mb-10 flex flex-col sm:flex-row gap-10 sm:gap-4 xl:p-[42px]">
      <div className="w-full sm:w-[50%] relative rounded-[20px] overflow-hidden aspect-[4/3] sm:aspect-auto">
        <Image
          src={ourMission}
          alt="Our Mission"
          fill
          className="object-cover object-[50%_35%]"
        />
      </div>

      <div className="flex flex-col w-full sm:w-[50%] justify-between">
        <p className="text-[14px] font-[500] text-primary-666 md:text-[16px] xl:text-[18px]">
          Our Purpose
        </p>
        <h2 className="text-[30px] font-[400] text-primary-000 pt-6 pb-4 leading-[46px] md:text-[34px] xl:text-[36px] xl:pt-12 xl:pb-8">
          Empowering you to see
          <br />
          <span> clearly, move freely, and live boldly.</span>
        </h2>
        <p className="text-[12px] font-[400] text-primary-1a1 text-justify md:text-[14px] xl:text-[16px]">
          At Spectrum, we design eyewear that enhances vision, comfort, and
          confidence for those who live with energy and curiosity. Each pair
          combines durability, style, and innovation to deliver clear vision,
          lightweight comfort, and reliable protection wherever life takes you.
          <br />
          <br />
          Spectrum represents clarity, confidence, and empowerment, inspiring
          you to push your limits, embrace every moment, and live with
          passion and purpose.
        </p>
      </div>
    </div>
  );
}

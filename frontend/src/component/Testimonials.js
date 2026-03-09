import Image from "next/image";
import { TestimonialsCard } from "./Card";

export default function Testimonials({
  items = [{ src, name, ig, sports, desc }],
}) {
  return (
    <>
      <div className="flex flex-col items-center text-center pt-10 lg:pt-25">
        <h3 className="text-[30px] font-[500] font-montserrat text-primary-000 max-w-[95%] cursor-default md:text-[36px] lg:text-[40px] xl:text-[44px] xl:max-w-[50%]">
          Testimonials From Our Customer
        </h3>
        <p className="mt-4 text-[12px] font-[400] text-[#616161] max-w-[95%] cursor-default md:text-[14px] lg:text-[15px] xl:text-[16px] xl:max-w-[50%]">
          Experience sport eyewear with ChromaFlex lenses and ultra-light
          frames, delivering vibrant vision and all-day comfort for every
          adventure.
        </p>
      </div>
      <div className="flex flex-col gap-2 mt-6 md:grid-cols-2 lg:mt-10 md:grid lg:grid-cols-3 xl:gap-8">
        {items.map((item, index) => (
          <TestimonialsCard
            src={item.src}
            desc={item.desc}
            name={item.name}
            ig={item.ig}
            sports={item.sports}
            key={index}
          />
        ))}
      </div>
    </>
  );
}

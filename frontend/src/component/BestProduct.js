import BestItemCarousel from "./BestItemCarousel";

export default function BestProduct() {
  return (
    <>
      <div className="pt-10 bg-secondary-fff pb-10">
        <h1 className="font-[500] text-[30px] text-primary-1a1 font-montserrat place-self-center md:text-[32px] lg:text-[36px] xl:text-[44px]">
          Our Best Product
        </h1>
        <h1 className="w-[95vw] font-[400] text-[12px] text-primary-666 font-montserrat place-self-center text-center mt-4 mb-6 md:text-[14px] lg:text-[15px] xl:w-[50%] xl:text-[16px]">
          Premium sports eyewear with UV-protective lenses, lightweight frames,
          and aerodynamic design. Durable, comfortable, and stylish for every
          outdoor activity.
        </h1>
        <BestItemCarousel />
      </div>
    </>
  );
}

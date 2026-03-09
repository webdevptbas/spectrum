"use client";

import Button from "./Button";
import exploreMore from "../images/explore-more.jpg";
import seeStore from "../images/see-store-1.jpg";
import Image from "next/image";

export default function FeatureHighlights() {
  const openWhatsApp = () => {
    const phoneNumber = "6282310526463";
    const message = `Hi, I want to ask about the Spectrum products`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  return (
    <>
      <div className="bg-secondary-fff pt-15 pb-2 md:pb-8">
        <div className="mb-10">
          <h1 className="flex font-[500] text-[30px] px-5 text-center text-primary-1a1 place-self-center md:text-[36px] lg:text-[40px] xl:text-[44px]">
            Unmatched Comfort & Visual Performance
          </h1>
          <p className="flex font-[400] text-[12px] px-5 text-center text-primary-666 place-self-center md:text-[14px] lg:text-[15px] xl:text-[16px]">
            Experience sport eyewear with ChromaFlex lenses and ultra-light
            frames, delivering vibrant vision and all-day comfort for every
            adventure.
          </p>
        </div>
        <div className="flex flex-col w-[95%] place-self-center mb-2 justify-between gap-2 md:flex-row xl:gap-10 xl:mb-20 ">
          <div className="relative flex flex-col justify-between py-10 px-10 md:justify-between h-[40vh] sm:h-[40vh] md:h-[65vh] lg:justify-start text-white w-[100%] gap-8 md:gap-4 xl:w-[50%] xl:h-[80vh] xl:gap-4">
            <Image
              src={exploreMore}
              alt="Explore More"
              fill
              priority
              className="object-cover rounded-[20px]"
            />
            <h1 className="flex font-[500] text-[30px] z-50 text-secondary-fff w-[100%] md:text-[36px] lg:text-[40px] xl:text-[44px] xl:w-[75%]">
              Lightweight Comfort for Every Adventure
            </h1>
            <p className="flex font-[400] text-[12px] z-50 text-secondary-fff w-[100%] font-montserrat md:text-[14px] lg:text-[15px] xl:text-[16px]">
              Designed for running, cycling, and outdoor pursuits. Featuring
              crystal-clear ChromaFlex lenses, ultra-light frames, and all-day
              comfort for peak performance.
            </p>
            <Button
              variant="secondaryWhite"
              className="max-w-fit z-50"
              href={"/collection"}
            >
              Explore More
            </Button>
          </div>
          <div className="relative flex flex-col justify-between py-10 px-10 md:justify-between h-[40vh] sm:h-[40vh] md:h-[65vh] lg:justify-start text-white w-[100%] gap-8 md:gap-6 lg:gap-4 xl:w-[50%] xl:h-[80vh] xl:gap-4">
            <Image
              src={seeStore}
              alt="See Store"
              fill
              priority
              className="object-top object-cover rounded-[20px]"
            />

            <div className="absolute inset-0 bg-black/15 rounded-[20px]"></div>

            <h1 className="flex font-[500] text-[30px] z-50 text-secondary-fff w-[100%] md:text-[36px] lg:text-[40px] xl:text-[44px] xl:w-[75%]">
              Visit Us & Feel the Difference!
            </h1>
            <p className="flex font-[400] text-[12px] z-50 text-secondary-fff w-[100%] font-montserrat md:text-[14px] lg:text-[15px] xl:text-[16px]">
              Try on our sport eyewear in-store and find the perfect fit for
              your active lifestyle.
            </p>
            <Button
              variant="secondaryWhite"
              className="max-w-fit z-50"
              onClick={openWhatsApp}
            >
              Chat Now
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

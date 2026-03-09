"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaAngleDoubleRight, FaCaretRight, FaCaretLeft } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";

import image1 from "../images/carousel/slide_1.webp";
import image2 from "../images/carousel/slide_2.webp";
import image3 from "../images/carousel/slide_3.webp";
import image4 from "../images/carousel/slide_4.webp";
import portrait1 from "@/images/carousel/slide_1_portrait.webp";
import portrait2 from "@/images/carousel/slide_2_portrait.webp";
import portrait3 from "@/images/carousel/slide_3_portrait.webp";
import portrait4 from "@/images/carousel/slide_4_portrait.webp";
import glasses1 from "../images/carousel/glasses1.png";
import glasses2 from "../images/carousel/glasses2.png";
import glasses3 from "../images/carousel/glasses3.png";
import Button from "./Button";
import useIsMobile from "@/util/useIsMobile";

const slides = [
  {
    bg: image1,
    mobileBg: portrait1,
    tag: "ChromaFlex",
    title: "Run Beyond Limits",
    desc: "Engineered for runners blending clarity, comfort, and endurance in every stride.",
    button: "Shop Now",
    slogan: "#poetryinvision",
    productImg: glasses1,
    productTech: "ChromaFlex",
    productTitle: "Hyperline Vortex Green Smoke Grey",
  },
  {
    bg: image3,
    mobileBg: portrait3,
    tag: "ChromaFlex",
    title: "Adapt to Every Light",
    desc: "Chroma Flex lenses shift with changing light built for speed, vision, and freedom.",
    button: "Shop Now",
    slogan: "#poetryinvision",
    productImg: glasses2,
    productTech: "ChromaFlex",
    productTitle: "Hyperline Vortex Green Smoke Grey",
  },
  {
    bg: image4,
    mobileBg: portrait4,
    tag: "ChromaFlex",
    title: "Ride with Precision",
    desc: "Cycling eyewear crafted to cut glare, enhance focus, and keep you moving fast.",
    button: "Shop Now",
    slogan: "#poetryinvision",
    productImg: glasses3,
    productTech: "ChromaFlex",
    productTitle: "Hyperline Vortex Green Smoke Grey",
  },
  {
    bg: image2,
    mobileBg: portrait2,
    tag: null,
    title: null,
    desc: null,
    button: null,
    slogan: null,
    productImg: glasses2,
    productTech: null,
    productTitle: null,
  },
];

export default function Carousel() {
  const isMobile = useIsMobile();

  return (
    <div className="relative w-full h-[100vh]">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
        autoplay={{ delay: 5000 }}
        loop
        className="w-full h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative w-full h-full">
              {/* Background image */}
              <Image
                src={isMobile ? slide.mobileBg : slide.bg}
                alt={slide.title ? slide.title : "Spectrum"}
                fill
                priority={idx === 0} // preload first slide
                className="object-cover"
              />

              {/* Overlay */}
              {/* <div className="absolute inset-0 bg-black/40"></div> */}

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end mb-6 left-6 text-white max-w-[80%] sm:left-10 md:left-15 xl:left-30 xl:justify-center">
                <h5 className="text-[14px] font-[400] md:text-[16px] lg:text-[18px] xl:text-[20px]">
                  {slide.tag}
                </h5>
                <h1 className="text-[30px] font-[700] font-montserrat md:text-[40px] lg:text-[50px] xl:text-[60px]">
                  {slide.title}
                </h1>
                <p className="text-[14px] font-[400] mb-6 md:text-[16px] lg:text-[17px] xl:text-[18px]">
                  {slide.desc}
                </p>
                {slide.button && (
                  <Button
                    variant="primaryWhiteSecond"
                    className="w-fit gap-2"
                    href={"/collection"}
                  >
                    {slide.button} <FaAngleDoubleRight />
                  </Button>
                )}
              </div>

              <h2 className="absolute bottom-4 right-4 italic text-[20px] font-[500] font-montserrat text-secondary-fff md:text-[26px] lg:text-[32px] xl:text-[36px] xl:bottom-8 xl:left-30">
                {slide.slogan}
              </h2>

              {/* Floating product card */}
              <div className="hidden xl:absolute bottom-8 right-8 rounded-[20px] bg-white/18 backdrop-blur-xl shadow-2xl w-[340px] h-[221px] px-6 py-6">
                {slide.productImg && (
                  <Image
                    src={slide.productImg}
                    alt={slide.productTitle ?? "Carousel Image"}
                    width={180}
                    height={104}
                    className="object-contain place-self-center mb-8"
                  />
                )}
                <div className="flex flex-col gap-2 mt-4 text-secondary-fff">
                  <p className="text-[14px] font-[400]">{slide.productTech}</p>
                  <p className="text-[14px] font-[600]">{slide.productTitle}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom nav + pagination */}
        <div className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer text-secondary-fff">
          <FaCaretLeft
            className="fill-secondary-fff/50 text-6xl"
            height={"50px"}
          />
        </div>
        <div className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer text-secondary-fff">
          <FaCaretRight
            className="fill-secondary-fff/50 text-6xl"
            height={"50px"}
          />
        </div>
      </Swiper>
    </div>
  );
}

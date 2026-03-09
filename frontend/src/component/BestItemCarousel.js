"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import { FreeMode, Pagination } from "swiper/modules";
import { Card } from "./Card";

import "./BestItemCarousel.css";
import { items } from "@/app/globalItem";

export default function BestItemCarousel() {
  return (
    <>
      <div className="best-item-swiper-wrapper w-[95%] flex place-self-center">
        <Swiper
          freeMode={true}
          modules={[FreeMode, Pagination]}
          slidesPerView={"auto"}
          pagination={{
            clickable: true,
          }}
        >
          {items
            .filter((item) => item.isNew)
            .map((item, index) => (
              <SwiperSlide key={index} className="!w-auto">
                <div className="min-w-[320px] xl:min-w-[460px]">
                  <Card
                    type={item.type}
                    isChromaFlex={item.isChromaFlex}
                    isNew={item.isNew}
                    name={item.name}
                    price={item.price}
                    sku={item.sku}
                    src={item.src}
                  />
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </>
  );
}

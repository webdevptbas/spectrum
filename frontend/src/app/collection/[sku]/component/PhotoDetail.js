"use client";

import Image from "next/image";
import { ChromaFlex } from "@/component/ChromaFlex";
import { CiCircleCheck } from "react-icons/ci";
import Button from "@/component/Button";
import { useState } from "react";
import OrderModal from "@/component/OrderModal";

export default function PhotoDetail({ item }) {
  const [orderOpen, setOrderOpen] = useState(false);
  const openWhatsApp = (type, name) => {
    const phoneNumber = "6282310526463";
    const message = `Hi, I want to ask about the availability of ${type} ${name}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  const openEmail = (type, name) => {
    const email = "sales@spectrum-optics.com";
    const subject = `Product Inquiry: ${type} ${name}`;
    const body = `Hi,\n\nI would like to ask about the availability of:\n\nProduct: ${type} ${name}\n\nThank you.`;

    const url = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = url;
  };

  if (!item) {
    return <div className="p-10 text-red-500">Item not found</div>;
  }

  return (
    <main className="flex justify-center">
      <div className="w-[95%] p-4 bg-secondary-fff mt-20 rounded-[20px] flex flex-col gap-2 sm:gap-6 md:gap-4 xl:p-8 xl:gap-8 sm:flex-row md:mt-20 lg:mt-20 xl:mt-10">
        <div className="sm:w-[50%] xl:max-w-[55%] h-full">
          <Image
            src={item.src}
            alt={item.name}
            className="object-contain rounded-[20px] h-full w-full border-1 border-secondary-e6e"
          />
        </div>
        <div className="w-full">
          <h3 className="text-[24px] font-[500] text-primary-1a1 md:text-[26px] xl:text-[28px]">
            {item.type} {item.name}
          </h3>

          {/* description */}
          <p className="text-[12px] md:text-[13px] lg:text-[14px] font-[400] text-primary-333 mt-4">
            {item.desc}
          </p>

          <hr className="border-secondary-e6e my-4 sm:my-2 xl:my-6" />

          {/* specs */}
          <div className="mt-4 flex gap-10 justify-between sm:justify-start">
            <div className="flex flex-col gap-2">
              <p className="text-[12px] text-[#616161]">{item.weightDesc}</p>
              <p className="text-[14px] md:text-[16px] xl:text-[18px] font-[500] text-primary-000 font-montserrat">
                {item.weight}
              </p>
            </div>
            {item.isChromaFlex && (
              <div className="flex flex-col gap-2">
                <p className="text-[12px] text-[#616161]">Adaptive Lens</p>
                <p className="text-[14px] md:text-[16px] xl:text-[18px] font-[500] text-primary-000 font-montserrat">
                  ChromaFlex
                </p>
              </div>
            )}
            <div className="flex flex-col gap-2">
              <p className="text-[12px] text-[#616161]">Vision Tech</p>
              <p className="text-[14px] md:text-[16px] xl:text-[18px] font-[500] text-primary-000 font-montserrat">
                {item.visionTech}
              </p>
            </div>
          </div>

          <hr className="border-secondary-e6e my-4 sm:my-2 xl:my-6" />
          {item.accessories && (
            <>
              <p className="text-[12px] md:text-[13px] lg:text-[14px] font-[500] text-primary-1a1 mb-4">
                Included Accessories
              </p>
              <div className="flex flex-col gap-2">
                {item.accessories.map((acc, index) => (
                  <p
                    key={index}
                    className="flex gap-2 items-center text-[12px] md:text-[13px] lg:text-[14px] text-primary-333"
                  >
                    <CiCircleCheck className="text-[17px] fill-primary-333" />
                    {acc}
                  </p>
                ))}
              </div>
              <hr className="border-secondary-e6e my-4 sm:my-2 xl:my-6" />
            </>
          )}

          {/* price */}
          <h3 className="text-[24px] md:text-[26px] lg:text-[28px] font-[500] text-primary-000 sm:my-4 my-6">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
            }).format(item.price)}
          </h3>

          <Button
            variant="primaryBlack"
            className="w-full"
            onClick={() => setOrderOpen(true)}
          >
            Order Now
          </Button>

          <OrderModal
            isOpen={orderOpen}
            onClose={() => setOrderOpen(false)}
            onWhatsApp={() => {
              setOrderOpen(false);
              openWhatsApp(item.type, item.name);
            }}
            onEmail={() => {
              setOrderOpen(false);
              openEmail(item.type, item.name);
            }}
          />
        </div>
      </div>
    </main>
  );
}

"use client";

import Image from "next/image";
import { ChromaFlex, ChromaFlexForIcon, NewColor } from "./ChromaFlex";
import Button from "./Button";
import { IoMdStar } from "react-icons/io";
import { MdOutlineAccountCircle } from "react-icons/md";
import Link from "next/link";
import { useState } from "react";
import OrderModal from "./OrderModal";

export function Card({ type, name, sku, price, src, isChromaFlex, isNew }) {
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

  return (
    <div
      className="group relative flex flex-col w-full max-w-[300px] max-h-[400px] 
      bg-white place-self-center border rounded-[20px] xl:rounded-[32px] p-4 xl:max-w-[400px] xl:min-h-fit"
      style={{ borderColor: "#0000000D" }}
    >
      <Link key={sku} href={`/collection/${sku}`}>
        <div className="w-full h-[180px] rounded-[20px] flex flex-col xl:h-[340px]">
          {isChromaFlex && (
            <ChromaFlex className="absolute xl:top-5 xl:left-5 w-fit" />
          )}

          {isNew && (
            <NewColor className="absolute top-11 xl:top-5 xl:left-34 w-fit" />
          )}
          <div className="h-full flex justify-center items-center">
            <Image
              src={src}
              alt={name}
              className="object-contain h-1/2 xl:h-auto"
              width="auto"
            />
          </div>
        </div>

        <div className="flex xl:gap-2 flex-col mt-4">
          <h2 className="text-[12px] font-[400] text-primary-000 md:text-[13px] lg:text-[13px] xl:text-[14px]">
            {type} {name}
          </h2>
          <p className="text-[14px] mt-4 text-primary-000 font-montserrat md:text-[18px] lg:text-[20px] xl:text-[24px] xl:mt-0">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
            }).format(price)}
          </p>
        </div>
      </Link>

      {/* Expanding Button */}
      <div className="overflow-auto max-h-30 transition-all duration-300 ease-in-out xl:max-h-0 xl:overflow-hidden xl:group-hover:max-h-20">
        <div className="mt-4">
          <Button
            variant="primaryBlack"
            className="w-full"
            onClick={() => setOrderOpen(true)}
          >
            Order Now
          </Button>
        </div>
      </div>

      <OrderModal
        isOpen={orderOpen}
        onClose={() => setOrderOpen(false)}
        onWhatsApp={() => {
          setOrderOpen(false);
          openWhatsApp(type, name);
        }}
        onEmail={() => {
          setOrderOpen(false);
          openEmail(type, name);
        }}
      />
    </div>
  );
}

export function InfoCard({ icon, title, desc }) {
  return (
    <div
      className="flex flex-col w-full h-[210px] bg-secondary-fff border-2 rounded-[20px] p-4"
      style={{ borderColor: "#E6E6E6" }}
    >
      <ChromaFlexForIcon>
        <div className="p-2">{icon}</div>
      </ChromaFlexForIcon>
      <div className="flex gap-2 flex-col mt-4">
        <h2 className="text-[14px] font-[500] text-primary-1a1 font-montserrat md:text-[15px] xl:text-[16px]">
          {title}
        </h2>
        <h2 className="text-[12px] font-[400] text-primary-1a1 md:text-[13px] xl:text-[14px]">
          {desc}
        </h2>
      </div>
    </div>
  );
}

export function TestimonialsCard({ src, name, ig, sports, desc }) {
  return (
    <div
      className="relative flex flex-col place-self-center h-[40vh] md:h-[350px] rounded-[32px] p-4 lg:h-[540px] w-full"
      style={{ borderColor: "#0000000D" }}
    >
      <div className="h-full flex justify-center items-center">
        <Image
          src={src}
          alt={`Testimonials by ${name}`}
          className="object-cover rounded-[32px]"
          fill
        />
      </div>

      <div className="relative flex gap-2 flex-col mt-4 p-4 rounded-[20px] backdrop-blur-xl">
        <div className="relative z-10">
          <p className="text-[12px] font-[400] text-secondary-fff text-justify cursor-default md:text-[13px] lg:text-[14px]">
            {`"${desc}"`}
          </p>
          <div className="mt-4">
            <p className="text-[14px] font-[600] text-secondary-fff cursor-default md:text-[15px] lg:text-[16px]">
              {name} {ig}
            </p>
            <p className="text-[12px] font-[400] text-secondary-fff cursor-default md:text-[13px] lg:text-[14px]">
              {sports}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlandInfo({ icon, title, desc }) {
  return (
    <div
      className="flex flex-col w-full h-[210px] bg-none p-2"
      style={{ borderColor: "#E6E6E6" }}
    >
      <div className="rounded-full w-fit bg-secondary-fff p-4 border-1 border-primary-666 flex place-self-center justify-center">
        {icon}
      </div>
      <div className="flex gap-2 flex-col mt-4">
        <p className="text-[14px] font-[500] text-primary-1a1 text-center font-montserrat sm:text-[16px]">
          {title}
        </p>
        <p className="text-[12px] font-[400] text-primary-1a1 text-center sm:text-[14px]">
          {desc}
        </p>
      </div>
    </div>
  );
}

export function BlandInfoNoBorder({ icon, title, desc }) {
  return (
    <div
      className="flex flex-col w-full h-full sm:h-[210px] bg-none p-2 sm:p-4"
      style={{ borderColor: "#E6E6E6" }}
    >
      <div className="w-fit p-4 flex place-self-center justify-center">
        {icon}
      </div>
      <div className="flex gap-2 flex-col mt-4">
        <h5 className="text-[18px] font-[500] text-primary-333 text-center sm:text-[20px]">
          {title}
        </h5>
        <p className="text-[12px] font-[400] text-primary-666 text-center sm:text-[14px]">
          {desc}
        </p>
      </div>
    </div>
  );
}

export function BlackIconInfoCard({ icon, title, desc }) {
  return (
    <div
      className="flex flex-col w-full h-full bg-none p-4 border-2 border-secondary-e6e rounded-[20px] xl:p-8 xl:h-[220px]"
      style={{ borderColor: "#E6E6E6" }}
    >
      <div className="rounded-full w-fit bg-primary-1a1 p-4 flex place-self-start justify-center">
        {icon}
      </div>
      <div className="flex gap-2 flex-col mt-4 mb-4 h-full justify-center">
        <p className="text-[14px] font-[500] text-primary-1a1 text-left font-montserrat md:text-[16px] xl:text-[16px]">
          {title}
        </p>
        <p className="text-[12px] font-[400] text-primary-333 text-left md:text-[13px] xl:text-[14px]">
          {desc}
        </p>
      </div>
    </div>
  );
}

export function ReviewCard({ username, date, comment, rating }) {
  return (
    <div className="border-1 border-[#616161] rounded-[20px] p-4 sm:p-6 flex flex-col gap-4 xl:gap-8">
      <div className="flex items-center gap-4">
        <MdOutlineAccountCircle size={50} fill="#000000" />
        <div className="flex flex-col gap-1">
          <p className="text-[14px] md:text-[16px] xl:text-[18px] font-[400] text-primary-000">
            {username}
          </p>
          <p className="text-[12px] md:text-[13px] xl:text-[14px] font-[400] text-[#616161]">
            {date}
          </p>
        </div>
      </div>
      <p className="text-[12px] md:text-[14px] xl:text-[16px] font-[400] text-primary-333">
        {comment}
      </p>
      <div className="flex items-center gap-2">
        <IoMdStar fill="#FFD208" size={23} />
        <p className="text-[12px] md:text-[14px] xl:text-[16px] font-[400] text-[#616161]">
          {rating}
        </p>
      </div>
    </div>
  );
}

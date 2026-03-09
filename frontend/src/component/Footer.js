"use client";

import Image from "next/image";
import logo from "../images/spectrum-icon.png";
import Link from "next/link";
import { TfiNewWindow } from "react-icons/tfi";

export default function Footer() {
  const informationItems = [
    {
      href: "/about-us",
      label: "About Us",
    },
    // {
    //   href: "/stockist",
    //   label: "Stockist",
    // },
    {
      href: "/faq",
      label: "FAQ",
    },
    // {
    //   href: "/warranty",
    //   label: "Warranty",
    // },
  ];

  const openWhatsApp = () => {
    const phoneNumber = "6282310526463";
    const message = `Hi, I want to ask about the Spectrum products`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  const openEmail = () => {
    const email = "sales@spectrum-optics.com";
    const subject = `About Spectrum Products`;
    const body = `Hi,\n\nI would like to ask about the Spectrum Products\n\nThank you.`;

    const url = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = url;
  };

  return (
    <footer
      className="w-full pt-5 flex justify-center sm:mb-0"
      style={{ backgroundColor: "var(--color-secondary-f2f)" }}
    >
      <div className="w-[95%] flex flex-col md:py-6">
        <div className="flex flex-col justify-between mb-4 gap-12 md:gap-6 md:flex-row">
          <div className="mobile-view hidden md:flex flex-col gap-4 text-primary-1a1">
            <div className="flex items-center gap-4 sm:gap-8 sm:justify-start">
              <Image src={logo} alt="Spectrum" width={56} height={56} />
              <span className="text-[28px] font-bold font-montserrat tracking-widest">
                SPECTRUM
              </span>
            </div>
            <p className="font-[400] text-[12px] sm:text-[14px]">
              ChromaFlex Sport Sunglasses for Style and Comfort
            </p>
          </div>
          <div className="tab-desktop-view flex flex-row md:hidden gap-4 text-primary-1a1">
            <Image src={logo} alt="Spectrum" width={56} height={56} />
            <div className="flex flex-col items-start gap-1">
              <span className="text-[28px] font-bold font-montserrat tracking-widest">
                SPECTRUM
              </span>
              <p className="font-[400] text-[12px] sm:text-[14px]">
                ChromaFlex Sport Sunglasses for Style and Comfort
              </p>
            </div>
          </div>
          <div className="flex justify-between gap-10 text-primary-1a1 md:max-w-fit md:justify-end">
            <div className="w-1/2 md:w-fit">
              <p className="font-[500] text-[14px] md:text-[16px]">
                INFORMATION
              </p>
              <nav className="flex flex-col space-x-6 text-[12px] font-[400] md:text-[14px]">
                {informationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 border-transparent hover:text-tersier-blue
                  `}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="w-1/2 md:w-fit">
              <p className="font-[500] text-[14px] md:text-[16px]">
                CONTACT US
              </p>
              <div className="flex flex-col text-[12px] font-[400] md:text-[14px]">
                <span
                  className="px-3 py-2 border-transparent cursor-pointer flex gap-2 items-center"
                  onClick={openWhatsApp}
                >
                  +62 823 1052 6463
                  <TfiNewWindow />
                </span>
                <span
                  className="px-3 py-2 border-transparent cursor-pointer flex gap-2 items-center"
                  onClick={openEmail}
                >
                  sales@spectrum-optics.com
                  <TfiNewWindow />
                </span>
              </div>
            </div>
          </div>
        </div>
        <hr
          style={{
            backgroundColor: "var(--color-secondary-ccc)",
            border: "none",
            height: "1px",
          }}
        />
        <p className="mt-4 mb-4 place-self-center text-[12px] text-[#616161] sm:mb-0 sm:text-[14px] font-montserrat">
          <span className="font-bold tracking-widest">SPECTRUM </span>
          &copy;{new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

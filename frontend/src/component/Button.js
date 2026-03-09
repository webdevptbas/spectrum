"use client";

import Link from "next/link";

export default function Button({
  children,
  onClick,
  variant = "primaryWhite",
  className,
  href,
}) {
  const base =
    "px-[20px] py-[14px] rounded-[20px] h-[42px] font-[400] text-[12px] transition-colors cursor-pointer flex justify-center items-center md:text-[13px] lg:text-[14px]";

  const styles = {
    primaryWhite:
      "bg-secondary-fff text-primary-333 border-1 border-primary-333 hover:bg-primary-1a1 hover:text-secondary-fff hover:border-secondary-fff hover:border-1",
    primaryWhiteSecond:
      "bg-secondary-fff text-primary-333 border-1 border-secondary-fff hover:bg-primary-1a1 hover:text-secondary-fff hover:border-secondary-fff hover:border-1",
    secondaryWhite:
      "text-secondary-fff border-secondary-fff border-1 bg-white/20 backdrop-blur-lg hover:text-black hover:bg-white hover:backdrop-blur-none",
    primaryBlack:
      " bg-black text-white hover:bg-secondary-fff hover:text-primary-333 hover:border-black hover:border-1",
    secondaryBlack:
      "text-primary-1a1 border-secondary-1a1 border-1 bg-white/20 backdrop-blur-lg hover:text-black hover:bg-white hover:backdrop-blur-none",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  const buttonClass = `${base} ${styles[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("https");

    if (isExternal) {
      // 🌐 External link (e.g. WhatsApp, Instagram, etc.)
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          {children}
        </a>
      );
    }

    // 🧭 Internal Next.js link
    return (
      <Link href={href} className={buttonClass}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={buttonClass}>
      {children}
    </button>
  );
}

"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa"; // example icons
import Image from "next/image";
import logo from "../images/spectrum-icon.png";
import { usePathname } from "next/navigation";
import { navItems, spectrumItems } from "@/app/globalItem";
import SearchBar from "./SearchBar";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef(null);

  const isHome = pathname === "/";
  const isAbout = pathname === "/about-us";

  const isSpectrumActive = spectrumItems.some((item) =>
    pathname?.startsWith?.(item.href)
  );

  const isCollectionActive = pathname?.startsWith("/collection");

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`flex justify-center w-full z-100 ${
        isHome || isAbout ? "fixed top-4" : "sticky top-4"
      }`}
    >
      <div className="w-[95%] rounded-xl border border-[#0000000D] backdrop-blur-lg bg-white/70 shadow-lg">
        <div className="max-w-full px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-primary-333 flex items-center gap-2">
            <Image src={logo} alt="Spectrum" width={38} height={38} />
            <span className="text-[18px] font-bold font-montserrat tracking-widest">
              SPECTRUM
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex space-x-6 text-[#333333">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/collection" && isCollectionActive);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 ${
                    isActive
                      ? "text-tersier-blue "
                      : "text-gray-700 border-transparent hover:text-tersier-blue"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Dropdown parent */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsOpen((prev) => !prev)}
                className={`px-3 py-2 flex items-center gap-2 ${
                  isSpectrumActive
                    ? "text-tersier-blue "
                    : "text-gray-700 border-transparent hover:text-tersier-blue"
                }`}
              >
                Spectrum in Action
                <FaChevronDown />
              </button>

              {isOpen && (
                <div
                  className="absolute left-0 mt-2 bg-white rounded-lg border-1 shadow-lg"
                  style={{ borderColor: "#D6D8E0" }}
                >
                  {spectrumItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-4 py-2 ${
                        pathname === item.href
                          ? "bg-blue-100 text-tersier-blue"
                          : "text-gray-700 hover:text-tersier-blue"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div>
            <SearchBar />
          </div>
        </div>
      </div>
    </header>
  );
}

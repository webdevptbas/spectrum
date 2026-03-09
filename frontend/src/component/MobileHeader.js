"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import logo from "../images/spectrum-icon.png";
import { usePathname } from "next/navigation";
import { navItems, spectrumItems } from "@/app/globalItem";
import SearchBar from "./SearchBar";

export default function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  const isSpectrumActive = spectrumItems.some((item) =>
    pathname?.startsWith(item.href)
  );
  const isCollectionActive = pathname?.startsWith("/collection");

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 w-full z-100 bg-white/80 backdrop-blur-xl border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="text-primary-333 flex items-center gap-2">
          <Image src={logo} alt="Spectrum" width={30} height={30} />
          <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold font-montserrat tracking-widest">
            SPECTRUM
          </span>
        </Link>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <SearchBar />
          <button onClick={() => setMenuOpen(true)}>
            <FaBars className="text-primary-333 text-md" />
          </button>
        </div>
      </div>

      {/* Overlay Menu Drawer */}
      <div
        className={`fixed inset-0 bg-white transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b border-gray-200">
          <span className="text-[14px] text-primary-333 font-montserrat font-bold tracking-widest">
            Menu
          </span>
          <button onClick={() => setMenuOpen(false)}>
            <FaTimes className="text-primary-333 text-xl" />
          </button>
        </div>

        <nav className="flex flex-col gap-3 px-4 py-2 bg-white text-[#333333] text-[14px] border-b-1 border-[#616161]">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`py-1 ${
                pathname === item.href ||
                (item.href === "/collection" && isCollectionActive)
                  ? "text-tersier-blue font-[500]"
                  : "hover:text-tersier-blue"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          {/* Spectrum in Action Dropdown */}
          <div>
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`w-full flex justify-between items-center py-2 ${
                isSpectrumActive
                  ? "text-tersier-blue font-medium"
                  : "text-gray-700 hover:text-tersier-blue"
              }`}
            >
              Spectrum in Action
              <FaChevronDown
                className={`transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="pl-4 mt-1 flex flex-col gap-2">
                {spectrumItems.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => {
                      setMenuOpen(false);
                      setDropdownOpen(false);
                    }}
                    className={`py-1 ${
                      pathname === sub.href
                        ? "text-tersier-blue font-medium"
                        : "text-gray-600 hover:text-tersier-blue"
                    }`}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

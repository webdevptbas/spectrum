"use client";

import { useState } from "react";
import { faqData } from "./item";
import { GoChevronDown, GoChevronUp } from "react-icons/go";

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState(faqData[0]);

  const [openPanels, setOpenPanels] = useState(
    Object.fromEntries(
      faqData.flatMap((cat) =>
        cat.questions.map((_, idx) => [`${cat.category}-${idx}`, true])
      )
    )
  );

  const togglePanel = (key) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-fit w-[95%] mt-6 mb-6 xl:mt-14 xl:mb-14 sm:flex-row">
      {/* Mobile Dropdown */}
      <div className="block sm:hidden w-full mb-2 relative">
        <button
          onClick={() => setIsDropdownOpen((prev) => !prev)}
          className="w-full flex justify-between items-center border border-gray-300 rounded-lg p-2 bg-white text-primary-000 font-[400]"
        >
          <span className="flex items-center gap-2 text-[12px]">
            <span className="text-[16px]">{selectedCategory.icon}</span>
            {selectedCategory.category}
          </span>
          {isDropdownOpen ? <GoChevronUp /> : <GoChevronDown />}
        </button>

        {isDropdownOpen && (
          <ul className="absolute mt-2 w-full bg-white shadow-md rounded-lg border border-gray-200 z-10">
            {faqData.map((cat) => (
              <li key={cat.category}>
                <button
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                    selectedCategory.category === cat.category
                      ? "font-[400] text-primary-000"
                      : "text-[#616161]"
                  }`}
                >
                  <span className="flex items-center gap-2 text-[12px]">
                    <span className="text-[16px]">{cat.icon}</span>
                    {cat.category}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Sidebar */}
      <aside className="hidden sm:block w-56 p-4">
        <ul className="space-y-2">
          {faqData.map((cat) => (
            <li key={cat.category}>
              <button
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-2 w-fit text-left py-2 text-[14px] xl:text-[16px] transition ${
                  selectedCategory.category === cat.category
                    ? "font-semibold text-primary-000 border-b-1 border-primary-000"
                    : "text-[#616161] hover:text-black"
                }`}
              >
                <span>{cat.category}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Content */}
      <main className="flex-1 sm:p-6">
        <h5 className="text-[16px] xl:text-[20px] hidden font-[500] text-primary-000 mb-4 sm:flex items-center gap-2">
          <span className="text-[20px] xl:text-[26px]">
            {selectedCategory.icon}
          </span>
          {selectedCategory.category}
        </h5>

        <div className="xl:mt-8">
          {selectedCategory.questions.map((item, index) => {
            const key = `${selectedCategory.category}-${index}`;
            return (
              <div key={key} className="w-full overflow-hidden">
                <button
                  onClick={() => togglePanel(key)}
                  className="w-full flex justify-between pt-4 xl:pt-8 items-center text-left cursor-pointer"
                >
                  <p className="font-[400] text-[14px] text-primary-000 xl:text-[18px]">
                    {item.q}
                  </p>
                  <span className="ml-2 text-xl">
                    {openPanels[key] ? <GoChevronUp /> : <GoChevronDown />}
                  </span>
                </button>
                {openPanels[key] && (
                  <p className="py-2 text-[#616161] font-[400] text-[12px] cursor-default xl:text-[16px]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

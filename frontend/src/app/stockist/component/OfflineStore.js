"use client";

import { useEffect, useState } from "react";
import { offlineStore } from "./items";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

export default function OfflineStore() {
  const [island, setIsland] = useState("Bali");
  const [openProvinces, setOpenProvinces] = useState({});
  const selectedIsland = offlineStore.find((i) => i.island === island);

  useEffect(() => {
    if (selectedIsland) {
      const expanded = {};
      selectedIsland.provinces.forEach((province) => {
        province.cities.forEach((city) => {
          expanded[city.city] = true;
        });
      });
      setOpenProvinces(expanded);
    }
  }, [selectedIsland]);

  const handleToggle = (cityName) => {
    setOpenProvinces((prev) => ({
      ...prev,
      [cityName]: !prev[cityName],
    }));
  };

  return (
    <>
      <div className="w-full flex flex-col items-center gap-6 mt-2 sm:mt-6">
        {/* Island Buttons */}
        <div className="flex gap-4 sm:gap-4">
          {offlineStore.map((i) => (
            <button
              key={i.island}
              className={`px-1 py-2 text-[12px] font-montserrat cursor-pointer md:text-[14px] xl:text-[16px] sm:px-4 sm:py-2 ${
                island === i.island
                  ? "bg-none text-primary-1a1 font-[500] border-b-1 border-primary-1a1"
                  : "bg-none text-primary-666"
              }`}
              onClick={() => setIsland(i.island)}
            >
              {i.island}
            </button>
          ))}
        </div>

        {/* Provinces */}
        <div className="w-full">
          {selectedIsland?.provinces.map((province) => (
            <div key={province.province}>
              {/* Cities */}
              {province.cities.map((city) => (
                <div key={city.city} className="mb-4 sm:mb-10">
                  {/* City button for toggle */}
                  <button
                    className="w-full flex gap-2 cursor-pointer py-2 sm:py-[14px]"
                    onClick={() => handleToggle(city.city)}
                  >
                    <div className="min-w-fit flex items-center gap-4">
                      <span>
                        {openProvinces[city.city] ? (
                          <IoIosArrowUp className="text-[20px] md:text-[22px] xl:text-[24px]" />
                        ) : (
                          <IoIosArrowDown className="text-[20px] md:text-[22px] xl:text-[24px]" />
                        )}
                      </span>
                      <p className="text-[20px] font-[500] text-primary-333 md:text-[22px] xl:text-[24px]">
                        {city.city}
                      </p>
                    </div>
                    <div className="w-full border-b-1 border-[#616161]/40" />
                  </button>

                  {/* City Dropdown */}
                  {openProvinces[city.city] && (
                    <div className="sm:py-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-2 sm:gap-y-10">
                        {city.stores.map((store, idx) => (
                          <div
                            key={idx}
                            className="border-r-1 border-[#616161]/40 py-4 px-6 sm:p-[24px] flex flex-col gap-4"
                          >
                            <p className="text-[14px] font-[500] text-primary-1a1 md:text-[15px] xl:text-[16px]">
                              {store.name}
                            </p>
                            <p className="text-[12px] font-[400] text-[#616161] md:text-[13px] xl:text-[14px]">
                              {store.address}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

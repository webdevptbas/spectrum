"use client";
import { useState } from "react";
import OnlineStore from "./component/OnlineStore";
import OfflineStore from "./component/OfflineStore";

export default function Stockist() {
  const [store, setStore] = useState("offline");

  return (
    <>
      {/* Other sections below */}
      <main className="flex flex-col items-center">
        <div className="flex flex-col items-center h-full text-center pt-20 xl:pt-12">
          <p className="font-[500] text-[#616161] text-[14px] md:text-[16px] xl:text-[18px]">
            Find Us
          </p>
          <h1 className="font-[500] text-primary-000 text-[30px] font-montserrat mt-4 mb-4 md:text-[38px] xl:text-[44px]">
            Shop Anywhere
          </h1>
          <p className="font-[400] text-primary-1a1 text-[12px] md:text-[14px] xl:text-[16px]">
            Shop with ease through our official online store
            <br />
            or visit us offline for personalized service and expert advice.
          </p>
        </div>
        <div className="w-full flex flex-col items-center gap-6 mt-8">
          {/* Toggle Buttons */}
          <div className="flex gap-4 font-montserrat">
            <button
              className={`px-4 py-2 text-[12px] cursor-pointer md:text-[14px] xl:text-[16px] ${
                store === "online"
                  ? "bg-none text-primary-1a1 border-b-1 font-[500] border-primary-1a1"
                  : "bg-none text-primary-666"
              }`}
              onClick={() => setStore("online")}
            >
              Online Store
            </button>
            <button
              className={`px-4 py-2 text-[12px] cursor-pointer md:text-[14px] xl:text-[16px] ${
                store === "offline"
                  ? "bg-none text-primary-1a1 border-b-1 font-[500] border-primary-1a1"
                  : "bg-none text-primary-666"
              }`}
              onClick={() => setStore("offline")}
            >
              Offline Store
            </button>
          </div>

          {/* Render Selected Component */}
          <div className="w-[95%]">
            {store === "online" ? <OnlineStore /> : <OfflineStore />}
          </div>
        </div>
      </main>
    </>
  );
}

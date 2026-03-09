import Image from "next/image";
import warranty from "../../../images/warranty.png";

export default function HeroWarranty() {
  return (
    <>
      <main className="flex flex-col items-center">
        <div className="relative z-10 flex flex-col items-center justify-center text-center mt-20 sm:mt-12 w-[95%] p-4 sm:p-12 h-[480px]">
          <Image
            src={warranty}
            alt="Warranty"
            fill
            className="object-cover object-[50%_14%] -z-10 rounded-[20px] "
          />
          <p className="font-[500] text-secondary-fff text-[14px] sm:text-[18px] text-center">
            Warranty
          </p>
          <h1 className="font-[500] text-secondary-fff text-[30px] sm:text-[44px] text-center font-montserrat w-full sm:max-w-[75%] mt-6 mb-4">
            Performance
            <br />
            eyewear you can rely on.
          </h1>
          <p className="font-[400] text-secondary-fff text-[12px] sm:text-[16px] text-center">
            Reliable eyewear designed for athletes who demand durability and
            performance.
            <br />
            Built to withstand tough conditions and backed by a comprehensive
            warranty for your peace of mind.
          </p>
        </div>
      </main>
    </>
  );
}

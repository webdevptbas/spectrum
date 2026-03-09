import Button from "@/component/Button";
import { GoClock } from "react-icons/go";
import { PiNotepad } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa";

export default function Support() {
  return (
    <>
      <div className="bg-secondary-fff pt-15 sm:pt-35 pb-8">
        <div className="mb-6 sm:mb-10">
          <h2 className="flex font-[400] text-[30px] sm:text-[36px] text-primary-000 place-self-center">
            Still Have Questions?
          </h2>
          <p className="flex font-[400] text-[12px] sm:text-[16px] text-primary-666 place-self-center mt-4 text-center">
            We’re here to help. If you need more information
            <br />
            or personalized support, feel free to reach out to our team anytime.
          </p>
        </div>
        <div className="flex flex-col sm:flow-row w-[95%] sm:w-[60%] place-self-center mb-10 sm:mb-20 justify-between gap-6 sm:gap-25 items-stretch text-center">
          {/* Card 1 */}
          <div className="relative grow flex flex-col py-6 px-6 sm:py-10 sm:px-10 w-full sm:w-[50%] rounded-[20px] border border-[#616161] h-full gap-6">
            <GoClock className="text-[30px] sm:text-[44px] fill-primary-000 place-self-center" />
            <h5 className="font-[500] text-[18px] sm:text-[20px] text-primary-333">
              Warranty Period
            </h5>
            <p className="font-[400] text-[12px] sm:text-[14px] text-primary-666">
              Designed for running, cycling, and outdoor pursuits. Featuring
              crystal-clear ChromaFlex lenses, ultra-light frames, and all-day
              comfort for peak performance.
            </p>
            <Button
              variant="primaryBlack"
              className="max-w-fit mt-auto place-self-center"
              href={`/collection`}
            >
              Shop Now
            </Button>
          </div>

          {/* Card 2 */}
          <div className="relative grow flex flex-col py-6 px-6 sm:py-10 sm:px-10 w-full sm:w-[50%] rounded-[20px] border border-[#616161] h-full gap-6">
            <PiNotepad className="text-[30px] sm:text-[44px] fill-primary-000 place-self-center" />
            <h5 className="font-[500] text-[18px] sm:text-[20px] text-primary-333">
              How to Submit a Claim
            </h5>
            <p className="font-[400] text-[12px] sm:text-[14px] text-primary-666">
              Simply contact our support team with your proof of purchase and
              photos of the defect. We’ll guide you through the process quickly
              and easily.
            </p>
            <Button
              href="https://wa.me/6281996200002"
              variant="primaryWhite"
              className="max-w-fit mt-auto place-self-center gap-2"
            >
              Chat via WhatsApp{" "}
              <FaWhatsapp className="fill-[#1FAF38] text-[19px]" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

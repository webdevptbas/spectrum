import Image from "next/image";
import about from "../../images/about.jpg";
import OurStory from "./component/OurStory";
import OurValue from "./component/OurValue";
import WhyChooseUs from "./component/WhyChooseUs";
import OurMission from "./component/OurMission";

export const metadata = {
  title: "About Us | Spectrum — #poetryInMotion",
  description:
    "At Spectrum, we design eyewear that enhances vision, comfort, and confidence for those who live with energy and curiosity. Each pair combines durability, style, and innovation to deliver clear vision, lightweight comfort, and reliable protection wherever life takes you.",
  openGraph: {
    title: "Spectrum — #poetryInMotion",
    description:
      "Discover Spectrum’s innovative eyewear designed for performance, comfort, and clarity.",
    url: "https://spectrum-optics.com",
    siteName: "Spectrum",
    images: [
      {
        url: "/frontend/src/images/specification/chromaflex.png",
        width: 1200,
        height: 630,
        alt: "Spectrum",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function About() {
  return (
    <>
      <section className="relative h-[100vh] w-full">
        {/* Background image */}
        <Image
          src={about}
          alt="About Us"
          fill
          priority
          className="object-cover object-[50%_40%]"
        />

        {/* Content */}
        <div className="relative w-[95%] z-10 flex flex-col place-self-center items-center h-full text-center pt-18 sm:pt-25">
          <p className="font-[500] text-[#616161] text-[14px] sm:text-[18px]">
            About Us
          </p>
          <h1 className="font-[500] text-primary-000 text-[32px] font-montserrat w-full sm:max-w-[75%] sm:text-[44px]">
            We’re here to keep your vision clear,
            <br />
            <span> no matter the challenge.</span>
          </h1>
        </div>
      </section>

      {/* Other sections below */}
      <main className="flex flex-col items-center bg-white">
        <OurStory />
        {/* <OurValue /> */}
        <WhyChooseUs />
        <OurMission />
      </main>
    </>
  );
}

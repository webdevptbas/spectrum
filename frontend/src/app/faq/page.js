import FAQComponent from "./component/faq";

export const metadata = {
  title: "FAQ | Spectrum — #poetryInMotion",
  description:
    "Explore our sport eyewear collection and get all the info you need. Need assistance? We’re here to help!",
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

export default function Faq() {
  return (
    <>
      {/* Other sections below */}
      <main className="flex flex-col items-center">
        <div className="flex flex-col items-center h-full text-center pt-20 xl:pt-12">
          <p className="font-[500] text-[#616161] text-[14px] md:text-[16px] xl:text-[18px]">
            FAQ
          </p>
          <h1 className="font-[500] text-primary-000 text-[30px] font-montserrat mt-4 mb-4 xl:leading-[58px] md:text-[38px] xl:text-[44px]">
            Got questions?
            <br />
            Ask us anything
          </h1>
          <p className="font-[400] text-primary-1a1 text-[12px] md:text-[14px] xl:text-[16px]">
            Explore our sport eyewear collection and get all
            <br />
            the info you need. Need assistance? We’re here to help!
          </p>
        </div>
        <FAQComponent />
      </main>
    </>
  );
}

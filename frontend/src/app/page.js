import BestProduct from "@/component/BestProduct";
import Carousel from "@/component/Carousel";
import FeatureHighlights from "@/component/FeatureHighlights";
import ProductFeatures from "@/component/ProductFeatures";
import Testimonials from "@/component/Testimonials";
import { testimonialItems } from "./globalItem";

export const metadata = {
  title: "Spectrum — #poetryInMotion",
  description:
    "At Spectrum, we design eyewear that enhances vision, comfort, and confidence for those who live with energy and curiosity. Each pair combines durability, style, and innovation to deliver clear vision, lightweight comfort, and reliable protection wherever life takes you.",
  keywords: [
    "spectrum",
    "eyewear",
    "glasses",
    "sports eyewear",
    "lifestyle",
    "running",
    "cycling",
  ],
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

export default function Home() {
  return (
    <>
      <Carousel />
      <main className="flex justify-center font-[var(--font-inter)]">
        <div className="home-layout w-[100%]">
          <BestProduct />
          <ProductFeatures />
          <FeatureHighlights />
          <div className="w-[95%] place-self-center mb-4 xl:mb-20">
            <Testimonials items={testimonialItems.slice(0, 3)} />
          </div>
        </div>
      </main>
    </>
  );
}

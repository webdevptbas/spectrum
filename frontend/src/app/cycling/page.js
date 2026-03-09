import SpectrumInActionLayout from "@/component/spectrumInAction/SpectrumInActionLayout";
import cycling1 from "../../images/spectrum-in-action/cycling2.webp";
import cycling2 from "../../images/spectrum-in-action/cycling5.webp";
import cycling3 from "../../images/spectrum-in-action/cycling3.webp";
import cycling4 from "../../images/spectrum-in-action/cycling4.webp";
import cycling5 from "../../images/spectrum-in-action/cycling1.webp";
import cycling6 from "../../images/spectrum-in-action/cycling6.webp";
import { items, testimonialItems } from "../globalItem";

export const metadata = {
  title: "Cycling in Action | Spectrum — #poetryInMotion",
  description:
    "Our eyewear combines lightweight durability with precision optics. Engineered for the road or trail, they keep you focused, comfortable, and ready for every turn.",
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

export default function Cycling() {
  const images = [
    {
      src: cycling1,
    },
    {
      src: cycling2,
    },
    {
      src: cycling3,
    },
  ];
  const target = [
    {
      src: cycling4,
    },
    {
      src: cycling5,
    },
    {
      src: cycling6,
    },
  ];

  const cyclingItems = testimonialItems.filter(
    (testimonial) => testimonial.category === "cycling"
  );

  const sortItems = [...items].sort(
    (a, b) => Number(b.isNew) - Number(a.isNew)
  );
  return (
    <>
      <main className="flex justify-center">
        <div className="w-[95%] mt-10 py-10 md:mt-20 xl:mt-0">
          <SpectrumInActionLayout
            aboutTitle="Hyperline"
            aboutTitleDesc="Ride Strong, Ride Clear"
            aboutDescription="Hyperline is crafted to handle every challenge on your path, offering lightweight durability and sharp vision for the ultimate cycling experience, designed to boost your confidence and endurance."
            imagesAbout={images}
            targetTitle="Built to Ride Every Mile"
            targetDescription="Hyperline combines lightweight durability with precision optics.
Engineered for the road or trail, they keep you focused, comfortable, and ready for every turn."
            imagesTarget={target}
            testimonialsItem={cyclingItems}
            productItem={sortItems.filter((item) => item.type === "Hyperline")}
            video={{
              desktop: "/videos/cycling_vid.mp4",
              mobile: "/videos/cycling_vid_portrait.mp4",
            }}
          />
        </div>
      </main>
    </>
  );
}

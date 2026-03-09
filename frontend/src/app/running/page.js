import SpectrumInActionLayout from "@/component/spectrumInAction/SpectrumInActionLayout";
import running1 from "../../images/spectrum-in-action/running1.webp";
import running2 from "../../images/spectrum-in-action/running2.webp";
import running3 from "../../images/spectrum-in-action/running3.webp";
import running4 from "../../images/spectrum-in-action/running4.webp";
import running5 from "../../images/spectrum-in-action/running5.webp";
import running6 from "../../images/spectrum-in-action/running6.webp";
import { items, testimonialItems } from "../globalItem";

export const metadata = {
  title: "Running in Action | Spectrum — #poetryInMotion",
  description:
    "Our eyewear is not just stylish it’s made for performance. Whether you run in the city or on the trail, its adaptive lens, featherweight build, and anti-bounce frame keep you clear, comfortable, and locked in.",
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

export default function Running() {
  const images = [
    {
      src: running1,
    },
    {
      src: running2,
    },
    {
      src: running3,
    },
  ];
  const target = [
    {
      src: running4,
    },
    {
      src: running5,
    },
    {
      src: running6,
    },
  ];
  const runningItems = testimonialItems.filter((t) => t.category === "running");

  const sortItems = [...items].sort(
    (a, b) => Number(b.isNew) - Number(a.isNew)
  );

  return (
    <>
      <main className="flex justify-center">
        <div className="w-[95%] mt-10 py-10 md:mt-10 xl:mt-0">
          <SpectrumInActionLayout
            aboutTitle="Neo80"
            aboutTitleDesc="More Than Eyewear. It's a Mindset"
            aboutDescription="Whether you're chasing your limits or just showing up with purpose, Neo80 is built to move with you. Every detail is crafted for clarity, focus, and full commitment because performance starts with the right frame of mind."
            imagesAbout={images}
            targetTitle="Made to Move With Every Stride"
            targetDescription="Neo80 is not just stylish it’s made for performance. Whether you run in the city or on the trail,
its adaptive lens, featherweight build, and anti-bounce frame keep you clear, comfortable, and locked in."
            imagesTarget={target}
            testimonialsItem={runningItems}
            productItem={sortItems.filter((item) => item.type === "Neo80")}
            video={{
              desktop: "/videos/running_vid.mp4",
              mobile: "/videos/running_vid_portrait.mp4",
            }}
          />
        </div>
      </main>
    </>
  );
}

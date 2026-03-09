import Image from "next/image";
import About from "./About";
import Target from "./Target";
import Testimonials from "../Testimonials";
import ProductSection from "./ProductSection";

export default function SpectrumInActionLayout({
  aboutTitle,
  aboutTitleDesc,
  aboutDescription,
  imagesAbout = [],
  video,
  targetTitle,
  targetDescription,
  imagesTarget = [],
  testimonialsItem = [],
  productItem = [],
  children,
}) {
  return (
    <div className="min-h-screen">
      {video ? (
        <video
          className="w-full h-[80vh] xl:h-[87vh] object-cover rounded-[20px]"
          autoPlay
          muted
          loop
          playsInline
        >
          {/* Mobile video */}
          {video.mobile && (
            <source
              src={video.mobile}
              media="(max-width: 1279px)"
              type="video/mp4"
            />
          )}

          {/* Desktop video */}
          {video.desktop && (
            <source
              src={video.desktop}
              media="(min-width: 1280px)"
              type="video/mp4"
            />
          )}
        </video>
      ) : (
        <div className="w-full h-[60vh] flex items-center justify-center text-secondary-fff bg-primary-666 rounded-[20px] sm:h-[80vh]">
          Video not found
        </div>
      )}
      <About
        title={aboutTitle}
        titleDesc={aboutTitleDesc}
        description={aboutDescription}
        images={imagesAbout}
      />

      <Target
        title={targetTitle}
        description={targetDescription}
        images={imagesTarget}
      />

      <Testimonials items={testimonialsItem} />

      <ProductSection items={productItem} />
    </div>
  );
}

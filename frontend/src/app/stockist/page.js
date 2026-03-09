import Stockist from "./Stockist";

export const metadata = {
  title: "Stockist | Spectrum — #poetryInMotion",
  description:
    "Shop with ease through our official online store or visit us offline for personalized service and expert advice.",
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

export default function Page() {
  return <Stockist />;
}

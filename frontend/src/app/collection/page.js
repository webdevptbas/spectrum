import { Card } from "@/component/Card";
import Link from "next/link";
import { items } from "../globalItem";

export const metadata = {
  title: "Collection | Spectrum — #poetryInMotion",
  description:
    "Discover Spectrum’s premium sports eyewear with UV-protective lenses, lightweight frames, and aerodynamic design. Durable, comfortable, and stylish for every outdoor activity.",
  openGraph: {
    title: "Spectrum — #poetryInMotion",
    description:
      "Discover Spectrum’s innovative eyewear designed for performance, comfort, and clarity.",
    url: "https://spectrum-optics.com/",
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

export default function Collection() {
  const typeOrder = {
    Neo80: 0,
    Hyperline: 1,
  };

  const sortItems = [...items].sort((a, b) => {
    const typeDiff = typeOrder[a.type] - typeOrder[b.type];
    if (typeDiff !== 0) return typeDiff;

    return Number(b.isNew) - Number(a.isNew);
  });
  return (
    <>
      <main className="flex justify-center">
        <div className="w-full px-2 pt-10 pb-2 mb-2 bg-white mt-10 rounded-[20px] md:py-5 md:mb-2 xl:w-[95%] xl:my-10 sm:px-0">
          <h5 className="text-[12px] font-[400] font-montserrat text-primary-666 flex place-self-center sm:text-[20px]">
            Our Collection
          </h5>
          <h2 className="text-[30px] font-[400] text-primary-1a1 flex text-center sm:text-[36px] place-self-center">
            Style Meets Performance
          </h2>
          <div className="grid grid-cols-2 gap-2 w-full h-auto mt-10 place-items-center p-0 sm:gap-y-14 lg:grid-cols-3 lg:gap-y-12 xl:grid-cols-4 xl:gap-4 xl:p-4">
            {sortItems.map((item) => (
              <Card
                key={item.sku}
                isChromaFlex={item.isChromaFlex}
                isNew={item.isNew}
                type={item.type}
                name={item.name}
                price={item.price}
                sku={item.sku}
                src={item.src}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

import { items } from "@/app/globalItem";
import CustomerReviews from "./component/CustomerReviews";
import PhotoDetail from "./component/PhotoDetail";
import Specifications from "./component/Specifications";

export function generateStaticParams() {
  return items.map((item) => ({
    sku: item.sku,
  }));
}

export async function generateMetadata({ params }) {
  const { sku } = params;
  const item = items.find((i) => i.sku === sku);

  if (!item) {
    return {
      title: "Product Not Found | Spectrum — #poetryInMotion",
      description: "This product could not be found.",
    };
  }

  return {
    title: `${item.type} ${item.name} | Spectrum — #poetryInMotion`,
    description: `Discover the ${item.type} ${item.name} by Spectrum. ${item.desc}`,
    openGraph: {
      title: `${item.name} | Spectrum`,
      description: item.desc || "Premium eyewear by Spectrum.",
      images: [
        {
          url:
            typeof item.src === "string"
              ? item.src
              : item.src?.src || "/images/specification/chromaflex.png",
          width: 1200,
          height: 630,
          alt: item.name,
        },
      ],
    },
  };
}

export default function ProductDetail({ params }) {
  const { sku } = params;
  const item = items.find((i) => i.sku === sku);

  if (!item) {
    return <div className="p-10 text-center">Product not found.</div>;
  }

  return (
    <>
      <PhotoDetail item={item} />
      <Specifications item={item} />
      {item.reviews && <CustomerReviews item={item} />}
    </>
  );
}

import { Card } from "../Card";

export default function ProductSection({ items = [] }) {
  return (
    <div className="w-full pt-10 pb-2 bg-white mt-2 rounded-[20px] xl:mt-[80px] xl:py-10">
      <h2 className="text-[30px] font-[500] font-montserrat text-primary-000 flex place-self-center xl:text-[36px]">
        Find Your Fit
      </h2>
      <p className="p-2 text-[12px] font-[400] text-[#616161] flex place-self-center xl:p-0 xl:text-[16px]">
        Our most popular performance eyewear built to move with you.
      </p>
      <div className="grid grid-cols-2 justify-center w-full gap-2 mt-6 px-2 md:grid-cols-3 md:place-items-center sm:gap-8 xl:flex xl:flex-wrap xl:gap-10 xl:px-4 xl:mt-10">
        {items.map((item) => (
          <Card
            key={item.sku}
            type={item.type}
            isChromaFlex={item.isChromaFlex}
            isNew={item.isNew}
            name={item.name}
            price={item.price}
            sku={item.sku}
            src={item.src}
          />
        ))}
      </div>
    </div>
  );
}

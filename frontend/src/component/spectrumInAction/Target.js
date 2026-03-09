import Image from "next/image";

export default function Target({ title, description, images = [{ src }] }) {
  return (
    <>
      <div className="flex flex-col items-center text-center pt-10 pb-6 sm:pt-25 sm:pb-10">
        <h3 className="text-[30px] font-[500] font-montserrat text-primary-000 md:text-[34px] xl:text-[36px] xl:max-w-[50%]">
          {title}
        </h3>
        <p className="mt-4 text-[12px] font-[400] text-[#616161] w-full md:text-[14px] xl:text-[16px] xl:max-w-[50%]">
          {description}
        </p>
      </div>
      <div className="grid grid-cols-2 grid-rows-2 gap-2 h-[50vh] xl:gap-8 xl:h-[100vh]">
        {images.map((image, index) => (
          <div
            key={index}
            className={`relative w-full h-full
        ${index === 0 ? "row-span-2" : ""}
        ${index === 2 ? "col-start-2 row-start-2" : ""}
      `}
          >
            <Image
              src={image.src}
              alt={title}
              fill
              className="object-cover rounded-[20px]"
            />
          </div>
        ))}
      </div>
    </>
  );
}

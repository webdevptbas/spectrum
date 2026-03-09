import Image from "next/image";

export default function About({
  title,
  titleDesc,
  description,
  images = [{ src }],
}) {
  return (
    <>
      <div className="flex flex-col items-start text-left justify-between pt-10 pb-6 sm:pt-25 sm:pb-10 xl:flex-row">
        <h2 className="text-[30px] font-[500] font-montserrat text-primary-000 w-full md:text-[34px] xl:text-[36px] xl:w-[35%]">
          {title}:{" "}
          <span className="font-[400] text-[#616161]">{titleDesc}</span>
        </h2>
        <p className="mt-4 text-[12px] font-[400] text-[#616161] w-full md:mt-2 md:text-[14px] xl:text-[16px] xl:w-[60%]">
          {description}
        </p>
      </div>
      <div className="flex flex-col gap-2 md:gap-4 xl:gap-8 md:grid xl:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={index}
            className="relative w-full h-[200px] sm:h-[30vh] xl:h-[540px]"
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

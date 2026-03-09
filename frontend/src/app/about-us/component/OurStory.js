export default function OurStory() {
  return (
    <div className="w-[95%] flex flex-col justify-between py-10 sm:flex-row sm:gap-4 sm:pt-30">
      <div className="w-full md:w-[50%] xl:w-[32%]">
        <p className="text-[14px] font-[500] text-primary-666 md:text-[16px] xl:text-[18px]">
          Our Story
        </p>
        <h2 className="text-[30px] font-[400] text-primary-000 pt-4 md:text-[34px] xl:text-[36px]">
          Seeing Beyond Limits
          <br />
          <span> Gear That Moves With You</span>
        </h2>
      </div>
      <div className="w-full md:w-[50%] xl:w-[62%] xl:place-self-center">
        <p className="text-[12px] font-[400] text-primary-1a1 text-justify pt-6 md:text-[14px] xl:text-[20px] md:pt-0">
          Spectrum began with a simple idea, to create eyewear that helps people
          see better and perform with confidence. We believe that the right gear
          can make a real difference, whether you’re competing, exploring, or
          just living every day to the fullest.
        </p>
      </div>
    </div>
  );
}

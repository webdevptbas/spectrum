import { ReviewCard } from "@/component/Card";

export default function CustomerReviews({ item }) {
  return (
    <>
      <div className="w-[95%] place-self-center bg-secondary-fff p-4 sm:p-8 rounded-[20px] mb-10">
        <h4 className="text-[18px] md:text-[22px] xl:text-[24px] font-[500] text-primary-1a1">
          Rating & Review
        </h4>
        <div className="mt-6 sm:mt-10 gap-4 xl:gap-6 flex flex-col">
          {item.reviews &&
            item.reviews.map((review, index) => (
              <ReviewCard
                key={index}
                index={index}
                username={review.username}
                date={review.date}
                comment={review.comment}
                rating={review.rating}
              />
            ))}
        </div>
      </div>
    </>
  );
}

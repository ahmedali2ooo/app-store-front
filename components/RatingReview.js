"use client";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { addRating, fetchRating } from "@/lib/actions/productAction";
import { toast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";

const RatingReview = ({ productId }) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);

  const handleRatingChange = (newRating) => {
    setRating(newRating);
  };

  useEffect(() => {
    const loadRatings = async () => {
      const result = await fetchRating(productId);
      setReviews(result);
    };

    loadRatings();
  }, []);

  const handleReviewChange = (e) => {
    setReview(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating > 0 && review.trim() !== "") {
      const newReview = {
        id: productId,
        rating,
        review,
        date: new Date().toLocaleDateString(),
      };

      const result = await addRating(newReview);

      if (result.success) {
        toast({
          title: "Success",
          description: "You have successfully add review to this product",
        });
      } else {
        toast({
          title: `Error`,
          description: result.error ?? "An Error occurred",
          variant: "destructive",
        });
      }
      setReviews([...reviews, newReview]);
      setRating(0);
      setReview("");
    }
  };

  const Star = ({ filled, onClick }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={filled ? "gold" : "none"}
      stroke="gold"
      strokeWidth="2"
      className="w-6 h-6 cursor-pointer"
      onClick={onClick}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );

  return (
    <div className="mt-24 bg-sky-950 p-5 rounded-[12]">
      <h2 className="text-xl font-semibold mb-4 text-white">Rate and Review</h2>
      <div className="flex mb-5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            filled={star <= rating}
            onClick={() => handleRatingChange(star)}
          />
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <textarea
          value={review}
          onChange={handleReviewChange}
          placeholder="Write your review here..."
          className="w-full p-2 border rounded"
        />
        <Button type="submit" className="mt-5">
          Submit Review
        </Button>
      </form>
      <h3 className="text-lg font-semibold my-4 text-white ">
        Customer Reviews
      </h3>
      {reviews.length === 0 ? (
        <p className="text-white">No reviews yet.</p>
      ) : (
        reviews.map((rev) => (
          <div key={rev.id} className="mb-10 ">
            <div className=" flex flex-row gap-2 mb-4">
              <Avatar>
                <AvatarFallback className="bg-amber-100">
                  {getInitials(rev?.userId?.name || "YOU")}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col max-md:hidden justify-center ">
                <p className="font-semibold text-white">
                  {rev?.userId?.name || "YOU"}
                </p>
              </div>
            </div>
            <div className="flex ml-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} filled={star <= rev.rating} />
              ))}
            </div>
            <p className="text-white mt-2 ml-5">{rev.review}</p>
            <p className="text-white mt-2 ml-5">{rev.date}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default RatingReview;

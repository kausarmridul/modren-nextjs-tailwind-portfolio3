"use client";
import { userReviewData } from "@/app/assets";
import SectionHeading from "@/components/helper/SectionHeading";
import { QuoteIcon } from "lucide-react";
import Image from "next/image";
import { FaStar } from "react-icons/fa6";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 3,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const Review = () => {
  return (
    <div
      id="testimonials"
      className="py-20 bg-gray-100 dark:bg-gray-900 scroll-mt-35"
    >
      <div className="w-[80%] mx-auto">
        <SectionHeading
          title_1={"Our Client"}
          title_2={"Review"}
          description={"Checkout our client reviews"}
        />
        <div className="mt-14">
          <Carousel
            responsive={responsive}
            infinite={true}
            autoPlay={true}
            autoPlaySpeed={4000}
            arrows={true}
          >
            {userReviewData.map((review) => (
              <div
                data-aos="fade-left"
                data-aos-delay={review.id * 200}
                key={review.id}
                className="bg-white shadow-md dark:bg-gray-800 rounded-lg m-3 p-6 relative"
              >
                <QuoteIcon className="w-8 h-8 absolute top-4 right-4 text-red-600 dark:text-yellow-300 opacity-20" />
                <div className="flex items-center mt-6">
                  <FaStar className="w-4 h-4 text-yellow-600 dark:text-yellow-300" />
                  <FaStar className="w-4 h-4 text-yellow-600 dark:text-yellow-300" />
                  <FaStar className="w-4 h-4 text-yellow-600 dark:text-yellow-300" />
                  <FaStar className="w-4 h-4 text-yellow-600 dark:text-yellow-300" />
                  <FaStar className="w-4 h-4 text-yellow-600 dark:text-yellow-300" />
                </div>
                <p className="mt-6 text-base text-gray-600 dark:text-gray-300 font-semibold">
                  {review.review}
                </p>
                <div className="w-full h-[1.2px] bg-gray-600 dark:bg-gray-300 opacity-10 my-6" />
                <div className="flex items-center space-x-4">
                  <Image
                    src={review.userImage}
                    alt={review.name}
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-gray-200">
                      {review.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {review.profession}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Review;

import React from "react";
import Image from "next/image";
import { styles } from "@/app/styles/style";
import ReviewCard from "../Review/ReviewCard";
import business from "../../../public/assets/business-img.png"

type Props = {};
export const reviews = [
  {
    name: "Aarav Mehta",
    profession: "Software Engineer",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    ratings: 5,
    comment:
      "This platform transformed the way I code. The projects and feedback helped me land a better job opportunity!",
  },
  {
    name: "Priya Sharma",
    profession: "Frontend Developer",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    ratings: 4,
    comment:
      "Loved the React and Node.js courses — clear, practical, and full of real-world examples!",
  },
  {
    name: "Rahul Verma",
    profession: "Data Analyst",
    avatar: "https://randomuser.me/api/portraits/men/68.jpg",
    ratings: 5,
    comment:
      "The lessons were concise, the projects were meaningful, and I could apply everything I learned immediately.",
  },
  {
    name: "Sneha Kapoor",
    profession: "Full Stack Developer",
    avatar: "https://randomuser.me/api/portraits/women/29.jpg",
    ratings: 5,
    comment:
      "A fantastic learning experience! The mentors and community support are truly next-level.",
  },
  {
    name: "Karan Patel",
    profession: "Student",
    avatar: "https://randomuser.me/api/portraits/men/21.jpg",
    ratings: 4,
    comment:
      "Even as a beginner, I found the content easy to follow and very motivating. Great platform for learning web dev!",
  },
  {
    name: "Riya Nair",
    profession: "UI/UX Designer",
    avatar: "https://randomuser.me/api/portraits/women/14.jpg",
    ratings: 5,
    comment:
      "I really liked how design principles were integrated with frontend tutorials. It improved my workflow drastically!",
  },
];


const Reviews = (props: Props) => {
  return (
    <div className="w-[90%] 800px:w-[85%] m-auto">
      <div className="w-full 800px:flex items-center">
        <div className="800px:w-[50%] w-full p-5">
          <Image
            src={business}
            alt="business"
            width={700}
            height={700}
          />
        </div>
        <div className="800px:w-[50%] w-full">
          <h1 className={`${styles.title} 800px:!text-[40px]`}>
            Our Students Are <span className="text-gradient">Our Strength</span>{" "}
            <br /> See What they Say About Us
          </h1>
          <br />
        </div>
        <br />
        <br />
       
      </div>
       <div className="grid grid-cols-1 gap-[25px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-2 lg:gap-[25px] xl:grid-cols-2 xl:gap-[35px] mb-12 border-0  md:[&>*:nth-child(6)]:!mt-[-40px]">
          {reviews && reviews.map((i, index) => <ReviewCard item={i} key={index}/>)}
        </div>
    </div>
  );
};

export default Reviews;

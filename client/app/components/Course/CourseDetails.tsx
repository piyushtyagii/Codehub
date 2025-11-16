import Ratings from "@/app/utils/Ratings";
import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { IoCheckmarkDoneOutline, IoCloseOutline } from "react-icons/io5";
import { format } from "timeago.js";
import CoursePlayer from "@/app/utils/CoursePlayer";
import { styles } from "@/app/styles/style";
import Link from "next/link";
import CourseContentList from "./CourseContentList";
import { Elements } from "@stripe/react-stripe-js";
import CheckOutForm from "../Payment/CheckOutForm";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import userIcon from "../../../public/assets/user.png";
import Image from "next/image";
import { VscVerifiedFilled } from "react-icons/vsc";
import Loader from "../loader/Loader";
type Props = {
  data: any;
  clientSecret: string;
  stripePromise: any;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setRoute: React.Dispatch<React.SetStateAction<string>>;
};

const CourseDetails = ({
  data,
  stripePromise,
  clientSecret,
  setRoute,
  setOpen: openAuthModel,
}: Props) => {
  const { data: userData, isLoading } = useLoadUserQuery(undefined, {});
  const [open, setOpen] = useState(false);
  const [user,setUser]= useState<any>();

  useEffect(()=>{
    setUser(userData?.user);
  },[userData])
console.log("course detauks",data);
  const discountPercentage =
    ((data?.estimatePrice - data.price) / data.estimatePrice) * 100;
  const discountPercentagePrice = discountPercentage.toFixed(0);
  console.log(user);
  const isPurchased = user?.courses?.find(
    (item: any) => item.courseId === data._id
  );

  console.log("isPurchased =", isPurchased);

  const handleOrder = (e: any) => {
    if (user) {
      setOpen(true);
    } else {
      setRoute("Login");
      openAuthModel(true);
    }
  };
  return (
    <>
      {isLoading || !user || !userData ? (
        <Loader />
      ) : (
        <div className="">
          <div className="w-[90%] 800px:w-[90%] m-auto py-5">
            <div className="flex w-full flex-col-reverse 800px:flex-row">
              <div className="w-full 800px:w-[65%] 800px:pr-5">
                <h1 className="text-[25px] font-Poppins font-[600] text-black dark:text-white">
                  {data.name}
                </h1>
                <div className="flex items-center justify-between pt-3">
                  <div className="flex items-center">
                    <Ratings rating={data.rating} />
                    <h5 className="text-black dark:text-white">
                      {data.reviews?.length} Reviews
                    </h5>
                  </div>
                  <h5 className="text-black dark:text-white">
                    {data?.purchased} Students
                  </h5>
                </div>
                <br />
                <h1 className="text-[25px] font-Poppins font-[600] text-black dark:text-white">
                  What you will learn from this course?
                </h1>
                <div className="">
                  {data.benefits?.map((item: any, index: number) => (
                    <div
                      className="w-full flex 800px:items-center py-2"
                      key={index}
                    >
                      <div className="w-[15px] mr-1">
                        <IoCheckmarkDoneOutline
                          size={20}
                          className="text-black dark:text-white"
                        />
                      </div>
                      <p className="pl-2 text-black dark:text-white">
                        {item.title}
                      </p>
                    </div>
                  ))}
                  <br />
                  <br />
                </div>
                <h1 className="text-[25px] font-Poppins font-[600] text-black dark:text-white">
                  What are the prerequisites for starting this course?
                </h1>
                {data.prerequisites?.map((item: any, index: number) => (
                  <div className="w-full flex 800px:items-center py-2" key={index}>
                    <div className="w-[15px] mr-1">
                      <IoCheckmarkDoneOutline
                        size={20}
                        className="text-black dark:text-white"
                      />
                    </div>
                    <p className="pl-2 text-black dark:text-white">
                      {item.title}
                    </p>
                  </div>
                ))}
                <br />
                <br />
                <div className="">
                  <h1 className="text-[25px] font-Poppins font-[600] text-black dark:text-white">
                    Course Overview
                  </h1>
                  {/* course content list */}
                  <CourseContentList data={data?.courseData} isDemo={true} />
                </div>
                <br />
                <br />
                {/**course description */}
                <div className="w-full">
                  <h1 className="text-[25px] font-Poppins font-[600] text-black dark:text-white">
                    Course Details
                  </h1>
                  <p className="text-[18px] mt-[20px] whitespace-pre-line w-full overflow-hidden text-black dark:text-white">
                    {data.description}
                  </p>
                </div>
                <br />
                <br />
                <div className="w-full">
                  <div className="800px:flex items-center">
                    <Ratings rating={data?.ratings} />
                    <div className="mb-2 800px:mb-[unset]" />
                    <h5 className="text-[25px] font-Poppins text-black dark:text-white">
                      {Number.isInteger(data?.ratings)
                        ? data?.ratings.toFixed(1)
                        : data?.ratings.toFixed(2)}{" "}
                      Course Rating * {data?.reviews?.length} Reviews
                    </h5>
                  </div>
                  <br />
                  {(data?.reviews && [...data.reviews].reverse()).map(
                    (item: any, index: number) => (
                      <div className="w-full pb-4" key={index}>
                        <div className="flex">
                          <div className="w-[50px] h-[50px]">
                            <Image
                              src={
                                item.user.avatar
                                  ? item.user.avatar.url
                                  : userIcon
                              }
                              alt={""}
                              width={50}
                              height={50}
                              className="w-[50px] h-[50px] object-cover rounded-full"
                            />
                          </div>
                          <div className="hidden 800px:block pl-2">
                            <div className="flex items-center">
                              <h5 className="text-[18px] pr-2 text-black dark:text-white">
                                {item.user.name}
                              </h5>
                              <Ratings rating={item.rating} />
                            </div>
                            <p className="text-black dark:text-white">
                              {item.comment}
                            </p>
                            <small className="text-[#000000d1] dark:text-[#ffffff83]">
                              {format(item.createdAt)} -
                            </small>
                          </div>
                          
                        </div>
                        {item?.commentReplies?.map((item: any, index: number) => (
                          <div className="w-full flex 800px:ml-16 my-5 dark:text-white text-black" key={index}>
                            <div className="w-[50px] h-[50px]">
                              <Image
                                src={
                                  item.user.avatar
                                    ? item.user.avatar.url
                                    : userIcon
                                }
                                alt={""}
                                width={50}
                                height={50}
                                className="w-[50px] h-[50px] object-cover rounded-full"
                              />
                            </div>
                            <div className="pl-3">
                              <div className="flex items-center">
                                <h5 className="text-[20px]">
                                  {item.user.name}
                                </h5>
                                {item.user.role === "Admin" && (
                                  <VscVerifiedFilled className="text-[#50c750] ml-2 text-[20px]" />
                                )}
                              </div>
                              <p className="">{item.comment}</p>
                              <small className="dark:text-[#ffffff83] text-[#000000b8]">
                                {!item.createdAt
                                  ? ""
                                  : format(item?.created_at)}
                              </small>
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className="w-full 800px:w-[35%] relative">
                <div className="sticky top-[100px] left-0 z-50 w-full">
                  <CoursePlayer videoUrl={data?.demoUrl} title={data?.title} />
                  {
                    !isPurchased && <div className="flex items-center">
                    <h1 className="pt-5 text-[25px] text-black dark:text-white">
                      {data.price === 0 ? "Free" : data.price + "$"}
                    </h1>
                    <h5 className="pl-3 text-[20px] mt-2 line-through opacity-80 text-black dark:text-white">
                      {data.estimatePrice}$
                    </h5>
                    <h4 className="pl-5 pt-4 text-[22px] text-black dark:text-white">
                      {discountPercentagePrice}% Off
                    </h4>
                  </div>
                  }
                  <div className="flex items-center">
                    {isPurchased ? (
                      <Link
                        className={`${styles.button} !w-[180px] my-3 font-Poppins cursor-pointer !bg-[#14dc67]`}
                        href={`/courseAccess/${data._id}`}
                      >
                        Course
                      </Link>
                    ) : (
                      <div
                        className={`${styles.button} !w-[180px] my-3 font-Poppins cursor-pointer !bg-[crimson]`}
                        onClick={handleOrder}
                      >
                        Buy Now
                      </div>
                    )}
                  </div>
                  <br />
                  <p className="pb-1 text-black dark:text-white">
                    - Source code included
                  </p>
                  <p className="pb-1 text-black dark:text-white">
                    - Lifetime access
                  </p>
                  <p className="pb-1 text-black dark:text-white">
                    - Certificate of completion
                  </p>
                  <p className="pb-1 text-black dark:text-white">
                    - Premium support
                  </p>
                </div>
              </div>
            </div>
          </div>
          <>
            {open && (
              <div className="w-full h-screen bg-[#00000036] fixed top-0 left-0 z-50 flex items-center justify-center">
                <div className="w-[500px] min-h-[50px] bg-white rounded-xl shadow p-3">
                  <div className="flex w-full justify-end">
                    <IoCloseOutline
                      size={40}
                      className="text-black"
                      onClick={() => setOpen(false)}
                    />
                  </div>
                  <div className="w-full ">
                    {stripePromise && clientSecret && (
                      <Elements
                        stripe={stripePromise}
                        options={{ clientSecret }}
                      >
                        <CheckOutForm
                          setOpen={setOpen}
                          data={data}
                          user={user}
                        />
                      </Elements>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        </div>
      )}
    </>
  );
};

export default CourseDetails;

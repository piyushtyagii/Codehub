import { styles } from "@/app/styles/style";
import CoursePlayer from "@/app/utils/CoursePlayer";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  AiFillStar,
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineStar,
} from "react-icons/ai";
import userIcon from "../../../public/assets/user.png";
import toast from "react-hot-toast";
import {
  useAddAnswerInQuestionMutation,
  useAddNewQuestionMutation,
  useAddReplyinReviewMutation,
  useAddreviewInCourseMutation,
  useGetCourseDetailsQuery,
} from "@/redux/features/courses/coursesApi";
import { format } from "timeago.js";
import { BiMessage } from "react-icons/bi";
import { VscVerifiedFilled } from "react-icons/vsc";
import Ratings from "@/app/utils/Ratings";
import socketIO from "socket.io-client";
const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URL || "";
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });

type Props = {
  data: any;
  id: any;
  activeVideo: number;
  setActiveVideo: React.Dispatch<React.SetStateAction<number>>;
  user: any;
  refetch: any;
};

const CourseContentMedia = ({
  data,
  id,
  activeVideo,
  setActiveVideo,
  user,
  refetch,
}: Props) => {
  const [activeBar, setActiveBar] = useState(0);
  const [question, setQuestion] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [answer, setAnswer] = useState("");
  const [questionId, setQuestionId] = useState("");
  const [isReviewReply, setIsReviewReply] = useState(false);
  const [reviewReply, setReviewReply] = useState("");
  const [reviewId, setReviewId] = useState("");
  const [
    addAnswerInQuestion,
    {
      isSuccess: answerSuccess,
      error: errorAnswer,
      isLoading: answerCreationLoading,
    },
  ] = useAddAnswerInQuestionMutation();
  const [
    addreviewInCourse,
    {
      isSuccess: reviewSuccess,
      error: reviewError,
      isLoading: reviewCreationLoading,
    },
  ] = useAddreviewInCourseMutation();
  const [
    addNewQuestion,
    { isSuccess, error, isLoading: questionCreationLoading },
  ] = useAddNewQuestionMutation({});
  const { data: courseData, refetch: courseRefetch } = useGetCourseDetailsQuery(
    id,
    { refetchOnMountOrArgChange: true }
  );
  const [
    addReplyInReview,
    {
      isSuccess: replyInReviewSuccess,
      error: replyInReviewError,
      isLoading: replyInReviewCreationLoading,
    },
  ] = useAddReplyinReviewMutation();
  const course = courseData?.course;

  const isReviewExists = course?.reviews?.find(
    (item: any) => item.user._id === user._id
  ); ///one user can give only one review
  const handleQuestionSubmit = () => {
    if (question.length === 0) {
      toast.error("Question cannot be empty");
    } else {
      addNewQuestion({
        question,
        courseId: id,
        contentId: data[activeVideo]._id,
      });
    }
  };
  const handleAnswerSubmit = async () => {

    await addAnswerInQuestion({
      answer,
      courseId: id,
      contentId: data[activeVideo]._id,
      questionId: questionId,
    });
  };
  
  const handleReviewSubmit = async () => {
    if (review.length === 0) {
      toast.error("Review cannot be empty");
    } else {
      addreviewInCourse({ courseId: id, comment:review, rating });
    }
  };
  
  const handleReviewReplySubmit = async () => {
    if (!replyInReviewCreationLoading) {
      if (reviewReply.length === 0) {
        toast.error("Review reply cannot be empty");
      } else {

        addReplyInReview({
          comment: reviewReply,
          courseId: id,
          reviewId: reviewId,
        });
      }
    }
  };
    useEffect(() => {
    if (isSuccess) {
      setQuestion("");
      refetch();
      toast.success("Question added successfully");
      socketId.emit("notification", {
        title: "New Question Recieved",
        message: `You have a new question in ${data[activeVideo].title}`,
        userId: user._id,
      });
    }
    if (answerSuccess) {
      setAnswer("");
      refetch();
      toast.success("Answer added successfully");
        console.log(course);
      if (user.role !== "Admin") {
        socketId.emit("notification", {
          title: "New Reply Recieved",
          message: `You have a new Question Reply in ${data[activeVideo].title}`,
          userId: user._id,
        });
      }
    }
    if (errorAnswer) {
      if ("data" in errorAnswer) {
        const errorMessage = errorAnswer as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (replyInReviewSuccess) {
      setReviewReply("");
      courseRefetch();
      toast.success("Reply in review added successfully");
    }
    if (error) {
      if ("data" in error) {
        const errorMessage = error as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (reviewSuccess) {
      setReview("");
      setRating(1);
      courseRefetch();
      toast.success("Review added successfully");
      socketId.emit("notification", {
        title: "New Review Recieved",
        message: `You have a new Review in ${data[activeVideo].title}`,
        userId: user._id,
      });
    }
    if (reviewError) {
      if ("data" in reviewError) {
        const errorMessage = reviewError as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (replyInReviewError) {
      if ("data" in replyInReviewError) {
        const errorMessage = replyInReviewError as any;
        toast.error(errorMessage.data.message);
      }
    }
  }, [
    isSuccess,
    answerSuccess,
    errorAnswer,
    error,
    reviewError,
    reviewSuccess,
    replyInReviewError,
    replyInReviewSuccess,
  ]);

  return (
    <div className="w-[95%] 800px:w-[86%] py-4 m-auto">
      <CoursePlayer
        title={data?.[activeVideo]?.title}
        videoUrl={data?.[activeVideo]?.videoUrl}
      />
      <div className="w-full flex items-center justify-between my-3">
        <div
          className={`${
            styles.button
          } text-white !w-[unset] !min-h-[40px] !py-[unset] ${
            activeVideo === 0 && "!cursor-no-drop opacity-[.8]"
          }`}
          onClick={() =>
            setActiveVideo(activeVideo === 0 ? 0 : activeVideo - 1)
          }
        >
          <AiOutlineArrowLeft className="mr-2" />
          Prev Lesson
        </div>
        <div
          className={`${styles.button} !w-[unset] !min-h-[40px] !py-[unset] ${
            data?.length - 1 === activeVideo && "!cursor-no-drop opacity-[.6]"
          }`}
          onClick={() =>
            setActiveVideo(
              data && data.length - 1 === activeVideo
                ? activeVideo
                : activeVideo + 1
            )
          }
        >
          <AiOutlineArrowRight className="ml-2" />
          Next Lesson
        </div>
      </div>
      <h1 className="pt-2  text-black dark:text-white text-[25px] font-[600]">
        {data[activeVideo]?.title}
      </h1>
      <br />
      <div className="w-full p-4 flex items-center justify-between bg-slate-500 bg-opacity-20 backdrop:blue shadow-[bg-slate-700] shadow-inner">
        {["Overview", "Resources", "Q&A", "Reviews"].map((text, index) => (
         <div key={index}>
           <h5
            className={`800p:text-[20px]  cursor-pointer ${
              activeBar === index
                ? "text-red-500"
                : "text-black dark:text-white"
            }`}
            onClick={() => setActiveBar(index)}
          >
            {text}
          </h5>
         </div>
        ))}
      </div>
      <br />
      {activeBar === 0 && (
        <p className="text-[18px] whitespace-pre-line mb-3 text-black dark:text-white">
          {data[activeVideo]?.description}
        </p>
      )}
      {activeBar === 1 && (
        <div className="">
          {data[activeVideo]?.links.map((item: any, index: number) => (
            <div className="mb-5" key={index}>
              <h2 className="800px:text-[20px] 800px:inline-block dark:text-white text-black">
                {item.title && item.title + " :"}
              </h2>
              <a
                href={item.url}
                className="inline-block text-[#4395c4] 800px:text-[20px] 800px:pl-2"
              >
                {item.url}
              </a>
            </div>
          ))}
        </div>
      )}
      {activeBar === 2 && (
        <>
          <div className="flex w-full">
            <Image
              src={user.avatar ? user.avatar.url : userIcon}
              alt={""}
              width={50}
              height={50}
              className="w-[50px] h-[50px] object-cover rounded-full"
            />
            <textarea
              name=""
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              id=""
              cols={40}
              rows={5}
              placeholder="Write your question"
              className="outline-none bg-transparent 800px:ml-3 border border-[#ffffff57] w-[95%] 800px:w-full p-2 rounded text-[18px] font-Poppins"
            ></textarea>
          </div>
          <div className="w-full flex justify-end">
            <div
              className={`${
                styles.button
              } !w-[120px] !h-[40px] text-[18px] mt-5 ${
                questionCreationLoading && "cursor-no-drop"
              }`}
              onClick={
                questionCreationLoading ? () => {} : handleQuestionSubmit
              }
            >
              Submit
            </div>
          </div>
          <br />
          <br />
          <div className="w-full h-[1px] bg-[#ffffff3b]">
            <CommentReply
              data={data}
              activeVideo={activeVideo}
              answer={answer}
              setAnswer={setAnswer}
              handleAnswerSubmit={handleAnswerSubmit}
              user={user}
              questionId={questionId}
              setQuestionId={setQuestionId}
              answerCreationLoading={answerCreationLoading}
            />
          </div>
        </>
      )}
      {activeBar === 3 && (
        <div className="w-full">
          <>
            {!isReviewExists && (
              <>
                <div className="flex w-full">
                  <Image
                    src={user.avatar ? user.avatar.url : userIcon}
                    alt={""}
                    width={50}
                    height={50}
                    className="w-[50px] h-[50px] object-cover rounded-full"
                  />
                  <div className="w-full">
                    <h5 className="pl-3 text-[20px] font-[500] dark:text-white text-black">
                      Give a Rating <span className="text-red-500">*</span>
                    </h5>
                    <div className="flex w-full ml-2 pb-3">
                      {[1, 2, 3, 4, 5].map((i) =>
                        rating >= i ? ( //is user have already set the rating
                          <AiFillStar
                            key={i}
                            className="mr-2 cursor-pointer"
                            color="rgb(246,186,0)"
                            size={25}
                            onClick={() => setRating(i)}
                          />
                        ) : (
                          <AiOutlineStar
                            key={i}
                            className="mr-1 cursor-pointer"
                            color="rgb(246,186,0)"
                            size={25}
                            onClick={() => setRating(i)}
                          />
                        )
                      )}
                    </div>
                    <textarea
                      name=""
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      id=""
                      cols={40}
                      rows={5}
                      placeholder="Write your review"
                      className="outline-none bg-transparent 800px:ml-3 border border-[#ffffff57] w-[95%] 800px:w-full p-2 rounded text-[18px] font-Poppins"
                    ></textarea>
                  </div>
                </div>
                <div className="w-full flex justify-end">
                  <div
                    className={`${
                      styles.button
                    } !w-[120px] !h-[40px] text-[18px] mt-5 800px:mr-0 mr-2 ${
                      reviewCreationLoading && "cursor-not-allowed"
                    }`}
                    onClick={
                      reviewCreationLoading ? () => {} : handleReviewSubmit
                    }
                  >
                    Submit
                  </div>
                </div>
              </>
            )}
            <br />
            <div className="w-full h-[1px] bg-[#ffffff3b]">
              <div className="w-full">
                {(course?.reviews && [...course.reviews].reverse()).map(
                  (item: any, index: number) => (
                    <div className="w-full my-5 dark:text-white text-black" key={index}>
                      <div className="w-full flex">
                        <div className="">
                          <Image
                            src={user.avatar ? user.avatar.url : userIcon}
                            alt={""}
                            width={50}
                            height={50}
                            className="w-[50px] h-[50px] object-cover rounded-full"
                          />
                        </div>
                        <div className="ml-2">
                          <h1 className="text-[18px]">{item?.user.name}</h1>
                          <Ratings rating={item.rating} />
                          <p>{item.comment}</p>
                          <small className="dark:text-[#ffffff83] text-[#0000009e]">
                            {format(item.createdAt)}
                          </small>
                        </div>
                      </div>
                      {user.role === "Admin" &&
                        item?.reviewReplies?.length === 0 && ( //admin can reply only once
                          <span
                            className={`${styles.label} !ml-12 cursor-pointer`}
                            onClick={() => {
                              setIsReviewReply(true);
                              setReviewId(item._id);
                            }}
                          >
                            Add Reply
                          </span>
                        )}
                        {item.reviewReplies?.map((item: any, index: number) => (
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
                              <h5 className="text-[20px]">{item.user.name}</h5>
                              {item.user.role === "Admin" && (
                                <VscVerifiedFilled className="text-[#50c750] ml-2 text-[20px]" />
                              )}
                            </div>
                            <p className="">{item.comment}</p>
                            <small className="dark:text-[#ffffff83] text-[#000000b8]">
                              {!item.createdAt ? "" : format(item?.created_at)}
                            </small>
                          </div>
                        </div>
                      ))}
                      {isReviewReply && reviewId===item._id && (
                        <div className="w-full flex relative">
                          <input
                            type="text"
                            className="block 800px:ml-12 mt-2 outline-none bg-transparent border-b dark:border-[#fff] border-[#000] p-[5px] w-[95%]"
                            placeholder="Enter your reply"
                            value={reviewReply}
                            onChange={(e) => setReviewReply(e.target.value)}
                          />
                          <button
                            className="absolute right-0 bottom-1"
                            onClick={() => {
                              reviewCreationLoading
                                ? null
                                : handleReviewReplySubmit();
                            }}
                            disabled={reviewCreationLoading}
                          >
                            Submit
                          </button>
                        </div>
                      )}
                      
                    </div>
                  )
                )}
              </div>
            </div>
          </>
        </div>
      )}
    </div>
  );
};

const CommentReply = ({
  data,
  activeVideo,
  answer,
  setAnswer,
  handleAnswerSubmit,
  user,
  questionId,
  setQuestionId,
  answerCreationLoading,
}: any) => {
  return (
    <>
      <div className="w-full my-3">
        {data[activeVideo].questions.map((item: any, index: number) => (
          <CommentItem
            key={index}
            data={data}
            activeVideo={activeVideo}
            item={item}
            index={index}
            answer={answer}
            setAnswer={setAnswer}
            questionId={questionId}
            setQuestionId={setQuestionId}
            handleAnswerSubmit={handleAnswerSubmit}
            answerCreationLoading={answerCreationLoading}
          />
        ))}
      </div>
    </>
  );
};

const CommentItem = ({
  data,
  questionId,
  setQuestionId,
  item,
  answer,
  setAnswer,
  handleAnswerSubmit,
  answerCreationLoading,
}: any) => {
  const [replyActive, setReplyActive] = useState(false);
  return (
    <>
      <div className="my-4">
        <div className="flex mb-2">
          <div className="">
            <Image
              src={item.user.avatar ? item.user.avatar.url : userIcon}
              alt={""}
              width={50}
              height={50}
              className="w-[50px] h-[50px] object-cover rounded-full"
            />
          </div>
          <div className="pl-3 dark:text-white text-black">
            <h5 className="text-[20px]">{item?.user.name}</h5>
            <p>{item?.question}</p>
            <small className="dark:text-[#ffffff83] text-[#000000b8]">
              {!item.createdAt ? "" : format(item?.createdAt)}
            </small>
          </div>
        </div>
        <div className="w-full flex">
          <span
            className="800px:pl-16 dark:dark:text-[#ffffff83] text-[#000000b8] cursor-pointer mr-2"
            onClick={() => {
              setReplyActive(!replyActive);
              setQuestionId(item._id);
            }}
          >
            {!replyActive
              ? item.questionReplies.length !== 0
                ? "All Replies"
                : "Add Reply"
              : "Hide Replies"}
          </span>
          <BiMessage
            size={20}
            className="cursor-pointer dark:dark:text-[#ffffff83] text-[#000000b8]"
          />
          <span className="pl-1 mt-[-4px] cursor-pointer dark:text-[#ffffff83] text-[#000000b8] ">
            {item.questionReplies.length}
          </span>
        </div>
        {replyActive && questionId === item._id &&  (
          <>
            {item.questionReplies.map((item: any,index:number) => (
              <div className="w-full flex 800px:ml-16 my-5 dark:text-white text-black" key={index}>
                <div className="w-[50px] h-[50px]">
                  <Image
                    src={item.user.avatar ? item.user.avatar.url : userIcon}
                    alt={""}
                    width={50}
                    height={50}
                    className="w-[50px] h-[50px] object-cover rounded-full"
                  />
                </div>
                <div className="pl-3">
                  <div className="flex items-center">
                    <h5 className="text-[20px]">{item.user.name}</h5>
                    {item.user.role === "Admin" && (
                      <VscVerifiedFilled className="text-[#50c750] ml-2 text-[20px]" />
                    )}
                  </div>
                  <p className="">{item.answer}</p>
                  <small className="dark:text-[#ffffff83] text-[#000000b8]">
                    {!item.createdAt ? "" : format(item?.createdAt)}
                  </small>
                </div>
              </div>
            ))}
            <>
              <div className="w-full flex relative dark:text-white text-black">
                <input
                  type="text"
                  className={`block 800px:ml-12 mt-2 outline-none bg-transparent border-b border-[#00000027] dark:text-white text-black dark:border-[#fff] p-[5px] w-[95%] ${
                    answer === "" ||
                    (answerCreationLoading && "cursor-not-allowed")
                  }`}
                  placeholder="Enter your answer`"
                  value={answer}
                  onChange={(e: any) => setAnswer(e.target.value)}
                />
                <button
                  className="absolute right-0 bottom-1"
                  type="submit"
                  onClick={()=>handleAnswerSubmit()}
                  disabled={answer === "" || answerCreationLoading}
                >
                  Submit
                </button>
              </div>
            </>
          </>
        )}
      </div>
    </>
  );
};

export default CourseContentMedia;

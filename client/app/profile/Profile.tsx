"use client";
import React, { FC, useEffect, useState } from "react";
import SidebarProfile from "./SidebarProfile";
import { useLogOutQuery } from "../../redux/features/auth/authApi";
import { signOut } from "next-auth/react";
import ProfileInfo from "./ProfileInfo";
import ChangePassword from "./ChangePassword";
import toast from "react-hot-toast";
import Courses from "../components/Route/Courses";
import CourseCard from "../components/Course/CourseCard";
import { useGetUsersAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import Loader from "../components/loader/Loader";

type Props = {
  user: any;
};

const Profile: FC<Props> = ({ user }) => {
  const [scroll, setScroll] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [logout, setLogout] = useState(false);
  const { isSuccess, isLoading } = useLogOutQuery(undefined, {
    skip: !logout ? true : false,
  });
  const [courses, setCourses] = useState([]);
  const [active, setActive] = useState(1);

  const { data, isLoading: coursesLoading } = useGetUsersAllCoursesQuery(
    undefined,
    {}
  );
console.log("user",user)
  const logoutHandler = async () => {
    try {
      if (!isLoading) {
        setLogout(true);
        await signOut(); // ✅ clear session
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      if (window.screenY > 85) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    });
  }
  useEffect(() => {
    if (isSuccess) {
      toast.success("Logged out successfully");
    }
    if (data) {
      console.log("data",data);
      const filteredCourses = user?.courses?.map((userCourse:any)=>data.courses.find((course:any)=>course._id === userCourse.courseId)).filter((course:any)=>course!== undefined);
      setCourses(filteredCourses)
      console.log("User courses",filteredCourses);
    }
  }, [isSuccess,data,user]);
  return (
    <>
    {
      coursesLoading?(<Loader/>):(<div className="w-[85%] flex mx-auto">
      <div
        className={`w-[60px] 800px:w-[310px] h-[450px] dark:bg-slate-900 bg-white bg-opacity-90 border dark:border-[#ffffff1d] border-[#0b0b0b53] rounded-[5px] dark:shadow-sm shadow-xl mt-[80px] sticky ${
          scroll ? "top-[120px]" : "top-[30px]"
        } left-[30px]`}
      >
        <SidebarProfile
          user={user}
          active={active}
          avatar={avatar}
          setActive={setActive}
          logoutHandler={logoutHandler}
        />
      </div>
      {active === 1 && (
        <div className="w-full h-full bg-transparent mt-[80]">
          <ProfileInfo avatar={avatar} user={user} />
        </div>
      )}
      {active === 2 && (
        <div className="w-full h-full bg-transparent mt-[80]">
          <ChangePassword />
        </div>
      )}
      {active === 3 && (
        <div className="w-full pl-7 px-2 800px:px-10 800px:pl-8 mt-[80px]">
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-2 lg:gap-[25px] xl:grid-cols-3 xl:gap-[35px]">
            {courses &&
              courses.map((item: any, index: number) => (
                <CourseCard
                  item={item}
                  key={index}
                  isProfile={true}
                />
              ))}
          </div>
          {courses.length === 0 && (
            <div className="flex items-center justify-around">
              <h1 className="text-[18px] font-Poppins ">No Courses enrolled.</h1>
            </div>
          )}
        </div>
      )}
    </div>)
    }
    </>
  );
};

export default Profile;

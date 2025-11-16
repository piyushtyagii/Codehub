import { useGetCourseContentQuery } from "../../../redux/features/courses/coursesApi";
import React, { useState } from "react";
import Loader from "../loader/Loader";
import Heading from "../../../app/utils/Heading";
import CourseContentMedia from "./CourseContentMedia"
import Header from "../Header";
import CourseContentList from "./CourseContentList";

type Props = {
  id: string;
  user:any;
};

const CourseContent = ({ id, user }: Props) => {
  const { data:contentData, isLoading,refetch } = useGetCourseContentQuery(id,{refetchOnMountOrArgChange:true});
  const data=contentData?.content;
  const [activeVideo,setActiveVideo] = useState(0);
  const [open,setOpen] = useState(false);
  const [route,setRoute] = useState('Login');
  console.log("coursecontentdata",contentData);
  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
       <>
       <Header
       activeItem={1}
       open={open}
       setOpen={setOpen}
       route={route}
       setRoute={setRoute}
       />
        <div className="w-full grid 800px:grid-cols-10">
          <Heading
            title={data?.[activeVideo]?.title}
            description="Codehub is a hub of emerging tech courses"
            keywords={data?.[activeVideo]?.tags}
          />
          <div className="col-span-7">
            <CourseContentMedia
            data={data}
            id={id}
            user={user}
            refetch={refetch}
            activeVideo={activeVideo}
            setActiveVideo={setActiveVideo}
            />
          </div>
          <div className="hidden 800px:block 800px:col-span-3">
            <CourseContentList
            data={data}
            activeVideo={activeVideo}
            setActiveVideo={setActiveVideo}
            />
          </div>
        </div>
       </>
      )}
    </>
  );
};

export default CourseContent;

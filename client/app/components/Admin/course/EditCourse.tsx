"use client";
import React, { useEffect, useState ,FC} from "react";
import CourseInformation from "./CourseInformation";
import CourseOptions from "./CourseOptions";
import CourseData from "./CourseData";
import CourseContent from "./CourseContent";
import CoursePreview from "./CoursePreview";
import {toast} from "react-hot-toast";
import {redirect} from "next/navigation";
import { useEditCourseMutation, useGetAllCoursesQuery } from "../../../../redux/features/courses/coursesApi";
import Loader from "../../loader/Loader";

type Props = {
    id:string
};

const EditCourse:FC<Props> = ({id}) => {
  
    const [editCourse,{isSuccess,error}] = useEditCourseMutation();
   const {data,isLoading, refetch } = useGetAllCoursesQuery(
      {},
      { refetchOnMountOrArgChange: true }
    ); 
    const [courseId,setCourseId] = useState("");

    const editCourseData = data && data.courses.find((i:any) =>
        i._id === id
    )
    
  const [courseInfo, setCourseInfo] = useState({
    name: "",
    description: "",
    price: "",
    estimatePrice: "",
    tags: "",
    level: "",
    categories:"",
    demoUrl: "",
    thumbnail: "",
  });
  const [benefits, setBenefits] = useState([{ title: "" }]);
  const [preRequisites, setPreRequisites] = useState([{ title: "" }]);
  const [courseContentData, setCourseContentData] = useState([
    {
      videoUrl: "",
      title: "",
      description: "",
      videoSection: "Untitled Section",
      videoLength:"",
      links: [
        {
          title: "",
          url: "",
        },
      ],
      suggestion: "",
    },
  ]);
  const [courseData, setCourseData] = useState({});
  const [initialized,setInitialized] = useState(false);
  useEffect(()=>{
    if(editCourseData && !initialized){
        setCourseInfo({
            name:editCourseData?.name,
            description:editCourseData?.description,
            price:editCourseData?.price,
            estimatePrice:editCourseData?.estimatePrice,
            tags:editCourseData?.tags,
            level:editCourseData?.level,
            categories:editCourseData?.categories,
            demoUrl:editCourseData?.demoUrl,
            thumbnail:editCourseData?.thumbnail?.url,
        })
        setBenefits(editCourseData?.benefits);
        setPreRequisites(editCourseData?.preRequisites);
        setCourseContentData(editCourseData?.courseData);
        setCourseId(editCourseData?._id)
        setInitialized(true);
    }
  },[editCourseData]);
  

  const handleSubmit = async () => {
    //format benefits array
    const formattedBenefits = benefits.map((benefit) => ({
      title: benefit.title,
    }));
    //formatted Pre Requisites
    const formattedPreRequisites = preRequisites.map((preRequisite) => ({
      title: preRequisite.title,
    }));

    //format course content array
    const formattedCourseContentData = courseContentData.map(
      (courseContent) => ({
        videoUrl: courseContent.videoUrl,
        title: courseContent.title,
        description: courseContent.description,
        videoSection: courseContent.videoSection,
        videoLength:courseContent.videoLength,
        links: courseContent.links.map((link) => ({
          title: link.title,
          url: link.url,
        })),
        suggestion: courseContent.suggestion,
      })
    );
    
    //prepare data object

    const data = {
      name: courseInfo.name,
      description: courseInfo.description,
      price: courseInfo.price,
      estimatePrice: courseInfo.estimatePrice,
      tags: courseInfo.tags,
      thumbnail: courseInfo.thumbnail,
      level: courseInfo.level,
      categories:courseInfo.categories,
      demoUrl: courseInfo.demoUrl,
      totalVideos: courseContentData.length,
      benefits: formattedBenefits,
      preRequisites: formattedPreRequisites,
      courseData: formattedCourseContentData,
    }

    setCourseData(data);
  };

  const handleCourseCreate = async (e:any)=>{
    console.log(courseData);
    const data = courseData;
    await editCourse({id:courseId,data});
    console.log("courseId",courseId)
  }
   useEffect(()=>{
        if(isSuccess){
            toast.success("Course updated successfully")
            redirect('/admin/courses')
        }
        if(error){
            if("data" in error){
                const errorMessage=error as any;
                toast.error(errorMessage.data.message);
                console.log(errorMessage.data.message)
            }
        }
    },[isSuccess,error]);
  const [active, setActive] = useState(0);
  return (
    <>
    {
      (isLoading || !editCourseData)?(<Loader/>):(<div className="w-full min-h-screen flex">
      <div className="w-[80%]">
        {active === 0 && (
          <CourseInformation
            courseInfo={courseInfo}
            setCourseInfo={setCourseInfo}
            active={active}
            setActive={setActive}
          />
        )}
        {active === 1 && (
          <CourseData
            benefits={benefits}
            setBenefits={setBenefits}
            preRequisites={preRequisites}
            setPreRequisites={setPreRequisites}
            active={active}
            setActive={setActive}
          />
        )}
        {active === 2 && (
          <CourseContent
            active={active}
            setActive={setActive}
            courseContentData={courseContentData}
            setCourseContentData={setCourseContentData}
            handleSubmit={handleSubmit}
          />
        )}
        {active === 3 && (
          <CoursePreview
          active={active}
          setActive={setActive}
          courseData={courseData}
          handleCourseCreate={handleCourseCreate}
          isEdit={true} 
          />
        )}
      </div>
      <div className="w-[20%] h-screen mt-[100px] fixed z-[-1] top-18 right-0">
        <CourseOptions active={active} setActive={setActive} />
      </div>
    </div>)
    }
    </>
  );
};

export default EditCourse;

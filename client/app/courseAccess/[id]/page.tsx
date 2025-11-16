'use client'
import CourseContent from '../../components/Course/CourseContent';
import Loader from '../../../app/components/loader/Loader';
import { useLoadUserQuery } from '@/redux/features/api/apiSlice';
import { redirect } from 'next/navigation';
import React, { use, useEffect } from 'react'

type Props = {
      params: Promise<{ id: string }>;
}

const Page = ({ params }: any) => {
     const { id } = React.use(params) as {id:string};

    const {isLoading,error,data} = useLoadUserQuery(undefined,{});

    useEffect(()=>{
        if(data){
            console.log(data);
            const isPurchased = data.user.courses.find((item:any)=>item.courseId===id);
            if(!isPurchased){
                console.log("isPurchased is false")
                redirect('/');
            }
            if(error){
                console.log(error);
                redirect('/');
            }
        }
    },[data,error])
  return (
    <>
    {
        isLoading ? (<Loader/>):(
            <CourseContent id={id} user={data?.user} />
        )
    }
    </>
  )
}

export default Page
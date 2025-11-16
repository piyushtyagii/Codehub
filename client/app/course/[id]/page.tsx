'use client'
import * as React from 'react'
import CourseDetailsPage from "@/app/components/Course/CourseDetailsPage"

type PageProps = {
   params: Promise<{ id: string }>;
};

const Page= ({ params }:any)=>{
    const { id } = React.use(params) as {id:string};
    return (
        <div>
            <CourseDetailsPage id={id}/>
        </div>
    )
}

export default Page
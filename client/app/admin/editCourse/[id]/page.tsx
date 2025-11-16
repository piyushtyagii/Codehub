"use client";
import AdminSidebar from "../../../components/Admin/sidebar/AdminSidebar";
import Heading from "../../../../app/utils/Heading";
import CreateCourse from "../../../components/Admin/course/CreateCourse";
import DashboardHeader from "../../../components/Admin/DashboardHeader";
import React, { useState } from "react";
import EditCourse from "@/app/components/Admin/course/EditCourse";

type Props = {};
const Page = ({ params }: any) => {
  const id = params?.id;
  const [open,setOpen] = useState(false);
  return (
    <div>
      <Heading
        title="Codehub - Admin"
        description="Codehub admin"
        keywords="programmin codehub MERN"
      />
      <div className="flex">
        <div className="1500px:w-[16%] w-1/5">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHeader open={open} setOpen={setOpen} />
          <EditCourse id={id}/>
        </div>
      </div>
    </div>
  );
};

export default Page;

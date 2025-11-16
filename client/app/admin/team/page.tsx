'use client'
import React from 'react'
import AdminSidebar from "../../components/Admin/sidebar/AdminSidebar"
import Heading from '@/app/utils/Heading'
import DashboardHero from '@/app/components/Admin/DashboardHero'
import AdminProtected from '@/app/hooks/AdminProtected'
import AllCourses from "../../components/Admin/course/AllCourses"
import AllUsers from '@/app/components/Admin/users/AllUsers'
import { truncateSync } from 'fs'

type Props = {}

const Page = (props: Props) => {
  return (
     <div>
          <AdminProtected>
            <div>
            <Heading 
            title="Codehub - Admin"
            description="Codehub is a hub of emerging tech courses"
                       keywords="Codehub MERN reactjs nodejs"
            />
            <div className="flex h-screen">
                <div className="1500px:w-[16%] w-1/5"> 
                <AdminSidebar/>
                </div>
                <div className="w-[85%]">
                  <DashboardHero />
                  <AllUsers isTeam={true}/>
                </div>
            </div>
        </div>
        </AdminProtected>
        </div>
  )
}

export default Page
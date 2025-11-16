'use client'
import React from 'react'
import Heading from '../../utils/Heading'
import AdminSidebar from '../../components/Admin/sidebar/AdminSidebar'
import AdminProtected from '../../hooks/AdminProtected'
import DashboardHero from '../../components/Admin/DashboardHero'
import AllInvoices from '@/app/components/Admin/Order/AllInvoices'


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
        <div className="flex h-[200vh]">
            <div className="1500px:w-[16%] w-1/5"> 
            <AdminSidebar/>
            </div>
            <div className="w-[85%]">
              <DashboardHero />
              <AllInvoices/>
            </div>
        </div>
    </div>
    </AdminProtected>
    </div>
  )
}

export default Page
'use client'
import React, { useState } from 'react'
import Heading from '../utils/Heading';
import Footer from '../components/Footer';
import Header from '../components/Header';
import FAQ from '../components/FAQ/FAQ';

type Props = {}

const Page = (props: Props) => {
     const [open,setOpen] = useState(false);
        const [activeItem,setActiveItem] = useState(4);
        const [route,setRoute] = useState("Login")
  return (
    <div className='min-h-screen'>
        <Heading
                title="About Us - Codehub"
                description="Codehub is a hub of emerging tech courses"
                keywords="Codehub MERN reactjs nodejs"
              />
              <Header
              open={open}
              setOpen={setOpen}
              activeItem={activeItem}
              route={route}
              setRoute={setRoute}
              />
              <FAQ/>
              <Footer/>
    </div>
  )
}

export default Page
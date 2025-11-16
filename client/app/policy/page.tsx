'use client'
import React, { useState } from 'react'
import Heading from "../utils/Heading";
import Header from "../components/Header";
import Policy from "./Policy";
import Footer from "../components/Footer";

type Props = {}

const Page = (props: Props) => {
    const [open,setOpen] = useState(false);
        const [activeItem,setActiveItem] = useState(3);
        const [route,setRoute] = useState("Login")
  return (
    <div>
        <Heading
        title="Policy - Codehub"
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
      <Policy/>
      <Footer/>
    </div>
  )
}

export default Page
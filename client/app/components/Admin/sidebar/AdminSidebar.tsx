"use client";
import React, { FC, JSX, useEffect, useState } from "react";
import {
  HomeOutlinedIcon,
  ArrowForwardIosIcon,
  ArrowBackIosIcon,
  PeopleOutlinedIcon,
  BarChartOutlinedIcon,
  ReceiptOutlinedIcon,
  MapOutlinedIcon,
  GroupsIcon,
  OndemandVideoIcon,
  VideoCallIcon,
  WebIcon,
  QuizIcon,
  WysiwygIcon,
  ManageHistoryIcon,
  SettingsIcon,
  ExitToAppIcon,
} from "./Icon";
import { Menu, MenuItem, ProSidebar } from "react-pro-sidebar";
import { useSelector } from "react-redux";
import { Box, Typography, IconButton } from "@mui/material";
import { useTheme } from "next-themes";
import Link from "next/link";
import Image from "next/image";
import avatarDefault from "../../../../public/assets/user.png";
import { useLogOutQuery } from "@/redux/features/auth/authApi";
import { signOut } from "next-auth/react";

interface itemProps {
  title: string;
  to: string;
  icon: JSX.Element;
  selected: string;
  setSelected: any;
}
type Props = {};

const Item: FC<itemProps> = ({ title, to, icon, selected, setSelected }) => {
  return (
    <Link href={to}>
      <MenuItem
        onClick={() => setSelected(title)}
        active={selected === title}
        icon={icon}
        style={{ display: "flex", alignItems: "center", gap: "8px" }}
      >
        <Typography className="!text-[16px] !font-Poppins">{title}</Typography>
      </MenuItem>
    </Link>
  );
};

const AdminSidebar: FC<Props> = ({}) => {
  const { user } = useSelector((state: any) => state.auth);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("");
  const [logout, setLogout] = useState(false);
  const { isSuccess: logoutsuccess, isLoading: logoutLoading } = useLogOutQuery(
    undefined,
    { skip: !logout ? true : false }
  );
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const logoutHandler = async () => {
    try {
      if (!logoutLoading) {
        setLogout(true);
        await signOut();
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };
  return (
    <Box
      sx={{
        "& .pro-sidebar-inner": {
          background: `${
            theme === "dark" ? "#111C43 !important" : "#fff !important"
          }`,
          height: "100vh !important",
          overflowY: "auto !important",
          scrollbarWidth: "thin",
        },
        "& .pro-sidebar-inner::-webkit-scrollbar": {
          width: "6px",
        },
        "& .pro-sidebar-inner::-webkit-scrollbar-thumb": {
          backgroundColor: "rgba(155,155,155,0.4)",
          borderRadius: "6px",
        },
        "& .pro-sidebar-inner::-webkit-scrollbar-thumb:hover": {
          backgroundColor: "rgba(155,155,155,0.6)",
        },
        "& .pro-icon-wrapper": {
          backgroundColor: "transparent !important",
        },
        "& .pro-inner-item": {
          display: "flex !important",
          flexDirection: "row !important",
          alignItems: "center !important",
          padding: "5px 35px 5px 20px !important",
          gap: "8px",
        },
        "& .pro-inner-item:hover": {
          color: "#868dfb !important",
        },
        "& .pro-menu-item.active": {
          color: "#6870fa !important",
        },
        "& .pro-menu-item": {
          color: `${theme !== "dark" && "#000"}`,
          
        },
      }}
      className="!bg-white dark:bg-[#111C43]"
    >
      <ProSidebar
        collapsed={isCollapsed}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: isCollapsed ? "62px" : "16%",
          transition: "all 0.3s ease",
          zIndex: 1000,
        }}
      >
        <Menu iconShape="square">
          {/* LOGO AND COLLAPSE ICON */}
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <ArrowForwardIosIcon /> : undefined}
            style={{ margin: "10px 0 20px 0" }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="15px"
              >
                <Link href="/">
                  <h3 className="text-[25px] font-Poppins uppercase dark:text-white text-black font-[700]">
                    Codehub
                  </h3>
                </Link>
                <IconButton
                  onClick={() => {
                    setIsCollapsed(!isCollapsed);
                  }}
                  className="inline-block"
                >
                  {isCollapsed ? <ArrowForwardIosIcon   className="text-black dark:text-[#ffffffc1] cursor-pointer font-[700]"/> : <ArrowBackIosIcon className="text-black dark:text-[#ffffffc1] cursor-pointer"  />}
                </IconButton>
              </Box>
            )}
          </MenuItem>

          {/* USER INFO */}
          {!isCollapsed && (
            <Link href="/profile">
              <Box mb="25px">
                <Box display="flex" justifyContent="center" alignItems="center">
                  <Image
                    alt="profile-user"
                    width={100}
                    height={100}
                    src={user?.avatar?.url || avatarDefault}
                    style={{
                      cursor: "pointer",
                      borderRadius: "50%",
                      border: "3px solid #5b6fe6",
                    }}
                  />
                </Box>
                <Box textAlign="center">
                  <Typography
                    variant="h4"
                    className="!text-[28px] text-black dark:text-[#ffffffc1] font-[800]"
                    sx={{ m: "10px 0 0 0" }}
                  >
                    {user?.name}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ m: "10px 0 0 0" }}
                    className="!text-[20px] text-black dark:text-[#ffffffc1] capitalize"
                  >
                    - {user?.role}
                  </Typography>
                </Box>
              </Box>
            </Link>
          )}

          {/* MENU ITEMS */}
          <Box paddingLeft={isCollapsed ? undefined : "10%"} pb="40px">
            <Item
              title="Dashboard"
              to="/admin"
              icon={<HomeOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            {/* DATA SECTION */}
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 25px" }}
              className="!text-[18px] text-black dark:text-[#ffffffc1] capitalize !font-[400]"
            >
              {!isCollapsed && "Data"}
            </Typography>
            <Item
              title="Users"
              to="/admin/users"
              icon={<GroupsIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Invoices"
              to="/admin/invoices"
              icon={<ReceiptOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            {/* CONTENT SECTION */}
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 20px" }}
              className="!text-[18px] text-black dark:text-[#ffffffc1] capitalize !font-[400]"
            >
              {!isCollapsed && "Content"}
            </Typography>
            <Item
              title="Create Course"
              to="/admin/createCourse"
              icon={<VideoCallIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Live Courses"
              to="/admin/courses"
              icon={<OndemandVideoIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            {/* CUSTOMIZATION */}
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 20px" }}
              className="!text-[18px] text-black dark:text-[#ffffffc1] capitalize !font-[400]"
            >
              {!isCollapsed && "Customization"}
            </Typography>
            <Item
              title="Hero"
              to="/admin/hero"
              icon={<WebIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="FAQ"
              to="/admin/faq"
              icon={<QuizIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Categories"
              to="/admin/categories"
              icon={<WysiwygIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            {/* CONTROLLERS */}
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 20px" }}
              className="!text-[18px] text-black dark:text-[#ffffffc1] capitalize !font-[400]"
            >
              {!isCollapsed && "Controllers"}
            </Typography>
            <Item
              title="Manage Team"
              to="/admin/team"
              icon={<PeopleOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            {/* ANALYTICS */}
            <Typography
              variant="h6"
              sx={{ m: "15px 0 5px 20px" }}
              className="!text-[18px] text-black dark:text-[#ffffffc1] capitalize !font-[400]"
            >
              {!isCollapsed && "Analytics"}
            </Typography>
            <Item
              title="Courses Analytics"
              to="/admin/courseAnalytics"
              icon={<BarChartOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Orders Analytics"
              to="/admin/orderAnalytics"
              icon={<MapOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Users Analytics"
              to="/admin/userAnalytics"
              icon={<ManageHistoryIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            {/* EXTRAS */}
            <Typography
              variant="h6"
              sx={{ m: "15px 0 5px 20px" }}
              className="!text-[18px] text-black dark:text-[#ffffffc1] capitalize !font-[400]"
            >
              {!isCollapsed && "Extras"}
            </Typography>
            <div
              className={`w-full flex items-center px-3 py-4 cursor-pointer bg-transparent
              }`}
              onClick={() => logoutHandler()}
            >
              <Item
                title="Logout"
                to="/"
                icon={<ExitToAppIcon />}
                selected={selected}
                setSelected={setSelected}
              />
            </div>
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default AdminSidebar;

import React, { FC, useEffect, useState } from "react";
import { IoMdNotificationsOutline } from "react-icons/io";
import ThemeSwitcher from "@/app/utils/ThemeSwitcher";
import socketIO from "socket.io-client";
import { RxCross2 } from "react-icons/rx";
import {
  useGetAllNotificationsQuery,
  useUpdateNotificationStatusMutation,
} from "@/redux/features/notifications/notificationsApi";
const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URL || "";
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });
import { format } from "timeago.js";

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const DashboardHeader: FC<Props> = ({ open, setOpen }) => {
  const { data, refetch } = useGetAllNotificationsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const [updateNotificationStatus, { isSuccess }] =
    useUpdateNotificationStatusMutation();
  const [notifications, setNotifications] = useState<any>([]);

  useEffect(() => {
    if (data) {
      setNotifications(
        data.notifications.filter((item: any) => item.status === "unread")
      );
    }
    if (isSuccess) {
      refetch();
    }
  }, [data, isSuccess,refetch]);

  useEffect(() => {
    socketId.on("newNotification", (data) => {
      refetch();
    });
  }, []);

  const handleNotificaionChange = async (id: string) => {
    await updateNotificationStatus(id);
  };
  return (
    <div className="flex items-center justify-end p-6 fixed top-5 right-0 z-[9999] bg-white dark:bg-[#111c43] border border-none shadow-md mr-[31px] mb-[5px] rounded-[50px] w-fit dark:shadow-[0_0_7px_1px_rgba(255,255,255,0.4)] py-[4px]">
      <ThemeSwitcher />
      <div className="relative cursor-pointer m-2">
        {open ? (
          <RxCross2 onClick={() => setOpen(false)} className="text-black dark:text-white" />
        ) : (
          <div onClick={() => setOpen(true)}>
            <IoMdNotificationsOutline className="text-2xl cursor-pointer dark:text-white text-black z-[9999]" />
            <span className="absolute -top-2 -right-2 bg-[#3ccba0] rounded-full w-[20px] h-[20px] text-[12px] flex items-center justify-center text-white">
              {notifications && notifications.length}
            </span>
          </div>
        )}
      </div>
      {open && (
        <div className="w-[350px] h-[50vh] dark:bg-[#111C43] bg-white shadow-xl absolute top-16 z-[999999] overflow-scroll rounded">
          <h5 className="text-center text-[20px] font-Poppins text-black dark:text-white p-3">
            Notifications
          </h5>

          {notifications &&
            notifications.map((item: any, index: number) => (
              <div
                className="dark:bg-[#2d3a4ea1] bg-[#00000013] font-Poppins border-b dark:border-b-[#ffffff47] border-b-[#0000000f]"
                key={index}
              >
                <div className="w-full flex items-center justify-between p-2">
                  <p className="text-black dark:text-white">{item.title}</p>
                  <p
                    className="text-black dark:text-white cursor-pointer"
                    onClick={() => handleNotificaionChange(item._id)}
                  >
                    Mark as read
                  </p>
                </div>
                <p className="px-2 text-black dark:text-white">
                  {item.message}
                </p>
                <p className="p-2 text-black dark:text-white text-[14px]">
                  {format(item.createdAt)}
                </p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default DashboardHeader;

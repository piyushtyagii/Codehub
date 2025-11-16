import React, { FC, useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, MenuItem, Modal, TextField } from "@mui/material";
import { AiOutlineDelete, AiOutlineMail } from "react-icons/ai";
import { useTheme } from "next-themes";
import { FiEdit2 } from "react-icons/fi";
import { useGetAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import Loader from "../../loader/Loader";
import { format } from "timeago.js";
import {
  useDeleteUserMutation,
  useGetAllUsersQuery,
  useUpdateUserRoleMutation,
} from "@/redux/features/user/userApi";
import { styles } from "@/app/styles/style";
import toast from "react-hot-toast";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import { useSelector } from "react-redux";

type Props = {
  isTeam: boolean;
};

const AllUsers: FC<Props> = ({ isTeam }) => {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");
  const [active, setActive] = useState(false);
  const [Role, setRole] = useState("Admin");
  const [Email, setEmail] = useState("");
  const [user,setUser] = useState("");
  const [userData,setUserData]=useState<any>([]);
  const { isLoading, data, refetch } = useGetAllUsersQuery(
    {},
    { refetchOnMountOrArgChange: true }
  );
  const [updateUserRole, { error: updateError, isSuccess }] =
    useUpdateUserRoleMutation();
  const [deleteUser, { error: deleteError, isSuccess: deleteSuccess }] =
    useDeleteUserMutation();
  const columns = [
    { field: "id", headerName: "ID", flex: 0.3 },
    { field: "name", headerName: "Name", flex: 0.5 },
    { field: "email", headerName: "Email", flex: 0.5 },
    { field: "role", headerName: "Role", flex: 0.5 },
    { field: "courses", headerName: "Purchased Courses", flex: 0.5 },
    { field: "created_at", headerName: "Joined", flex: 0.5 },
    {
      field: "delete",
      headerName: "Delete",
      flex: 0.2,
      renderCell: (params: any) => {
        return (
          <>
            <Button
              onClick={() => {
                setOpen(!open);
                setUserId(params.row.id);
              }}
            >
              <AiOutlineDelete
                className="dark:text-white text-black"
                size={20}
              />
            </Button>
          </>
        );
      },
    },
    {
      field: " ",
      headerName: "Email",
      flex: 0.2,
      renderCell: (params: any) => {
        return (
          <>
            <a href={`mailto:${params.row.email}`}>
              <AiOutlineMail
                className="dark:text-white text-black mt-4"
                size={20}
              />
            </a>
          </>
        );
      },
    },
  ];
  const rows: any = [
  
  ];
  if (isTeam) {
    const newData =
      data && data.users.filter((item: any) => item.role === "Admin");
    newData &&
      newData.forEach((item: any) => {
        rows.push({
          id: item._id,
          name: item.name,
          email: item.email,
          role: item.role,
          courses: item.courses.length,
          created_at: format(item.createdAt),
        });
      });
  } else {
    data &&
      data?.users?.forEach((item: any) => {
        rows.push({
          id: item._id,
          name: item.name,
          email: item.email,
          role: item.role,
          courses: item.courses.length,
          created_at: format(item.createdAt),
        });
      });
  }

  
  const handleRole = async () => {
    console.log(user,Role);
    await updateUserRole({ email:user,role:Role });
    setActive(false);
  };
  const handleDelete = async () => {
    const id = userId;
    await deleteUser(id);
    setOpen(false);
  };
  useEffect(()=>{
  if(data){
  setUserData(data);
  }
  },[data])
  console.log("userDatau",userData)
useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success("User updated successfully");
      setActive(false);
    }
    if(updateError){
      if ("data" in updateError) {
        const errorMessage = updateError as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (deleteSuccess) {
      refetch();
      toast.success("User deleted successfully");
      setOpen(false);
    }
    if (deleteError) {
      if ("data" in deleteError) {
        const errorMessage = deleteError as any;
        toast.error(errorMessage.data.message);
      }
    }
  }, [isSuccess,updateError,deleteSuccess,deleteError]);
  return (
    <div className="mt-[120px]">
      {isLoading ? (
        <Loader />
      ) : (
        <>
        <div className="flex items-center justify-center dark:text-white text-black">
          <h1 className="text-[23px] font-[800] mt-[-100px]">All users</h1>
        </div>
        <Box m="20px">
          {isTeam && (
            <div className="w-full flex justify-end">
              <div
                className={`${styles.button} !w-[200px] dark:bg-[#57c7a3] !h-[35px] dark:border dark:border-[#ffffff6c]`}
                onClick={() => {
                  setActive(!active);
                }}
              >
                Add new member
              </div>
            </div>
          )}
          <Box
            m="40px 0 0 0"
            height="80vh"
            sx={{
              "& .MuiDataGrid-root": {
                border: "none",
                outline: "none",
              },
              "& .css-pqjvzy-MuiSvgIcon-root-MuiSelect-icon": {
                color: theme === "dark" ? "#fff" : "#000",
              },
              "& .MuiDataGrid-sortIcon": {
                color: theme === "dark" ? "#fff" : "#000",
              },
              "& .MuiDataGrid-row": {
                color: theme === "dark" ? "#fff" : "#000",
                borderBottom:
                  theme === "dark"
                    ? "1px solid #ffffff30!important"
                    : "1px solid #ccc!important",
              },
              "& .MuiTablePagination-root": {
                color: theme === "dark" ? "#fff" : "#000",
              },
              "& .MuiDataGrid-cell": {
                borderBottom: "none",
              },
              "& .name-column--cell": {
                color: theme === "dark" ? "#fff" : "#000",
              },
              "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeadersInner, & .MuiDataGrid-columnHeader":
                {
                  color: theme === "dark" ? "#fff" : "#000",
                  backgroundColor: theme === "dark" ? "#3e4396" : "#A4A9FC",
                  borderBottom: "none",
                },
              "& .MuiDataGrid-row.Mui-selected": {
                backgroundColor:
                  theme === "dark"
                    ? "#1F2A40 !important"
                    : "#d0d0ff !important",
                color: theme === "dark" ? "#fff" : "#000",
              },
              "& .MuiDataGrid-virtualScroller": {
                backgroundColor: theme === "dark" ? "#1F2A40" : "#F2F0F0",
              },
              "& .MuiDataGrid-row:hover": {
                backgroundColor: theme === "dark" ? "#2A3456" : "#f5f5f5", // dark hover color
              },
              "& .MuiDataGrid-footerContainer": {
                color: theme === "dark" ? "#fff" : "#000",
                borderTop: "none",
                backgroundColor: theme === "dark" ? "#3e4396" : "#A4A9FC",
              },
              "& .MuiCheckbox-root": {
                color:
                  theme === "dark" ? `#b8ebde !important` : `#000 !important`,
              },
              "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
                color: `#fff !important`,
              },
              "& .centered-cell": {
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              },
            }}
          >
            <DataGrid checkboxSelection rows={rows} columns={columns} />
          </Box>
          {active && (
            <Modal
              open={active}
              onClose={() => setActive(false)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-[#111C43] p-6 rounded-2xl shadow-lg w-[350px] sm:w-[400px]">
                <h1 className="text-lg font-semibold text-center mb-4 text-gray-800 dark:text-white">
                  Change user role :
                </h1>
                            <select
                              name=""
                              id=""
                              className={`${styles.input}`}
                              value={user || " "}
                              onChange={(e: any) => {
                                setUser(e.target.value);
                              }}
                            >
                              <option
                                className="text-black dark:text-white bg-white dark:bg-black"
                                value=" "
                              >
                                Select user
                              </option>
                              {
                              userData && userData.users.map((item:any,index:number)=>(
                              <option
                                className="text-black dark:text-white bg-white dark:bg-black"
                                value={item.email}
                                key={index}
                              >
                                {item.email}
                              </option>
                              ))
                              }
                            </select>
                {/*
                <input
                 type="text"
                  value={Email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-base mb-4 p-2 border rounded-md text-black dark:text-white bg-transparent border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter the email"
                />
                */}


                {/* Role Dropdown */}
                <select
                  value={Role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full text-base mb-4 p-2 border rounded-md text-black dark:text-white bg-transparent border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option
                    value="Admin"
                    className="text-black dark:text-white bg-transparent dark:bg-black"
                  >
                    Admin
                  </option>
                  <option
                    value="User"
                    className="text-black dark:text-white bg-transparent dark:bg-black"
                  >
                    User
                  </option>
                </select>

                {/* Action buttons */}
                <div className="flex w-full items-center justify-center">
                  <div
                    className={`${styles.input} !w-[120px] h-[35px] !bg-green-600 !hover:bg-green-800 text-white flex items-center justify-center cursor-pointer`}
                    onClick={() => handleRole()}
                  >
                    Confirm
                  </div>
                </div>
              </Box>
            </Modal>
          )}
          {open && (
            <Modal
              open={open}
              onClose={() => setOpen(false)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-[#111C43] p-6 rounded-2xl shadow-lg w-[350px] sm:w-[400px]">
                <h1 className="text-lg font-semibold text-center mb-4 text-gray-800 dark:text-white">
                  Are you sure you want to delete this user?
                </h1>

                {/* Action buttons */}
                <div className="flex w-full items-center justify-between">
                  <div
                    className={`${styles.input} !w-[120px] h-[35px] !bg-[#09b27c] hover:bg-[#047c54] border-none text-white flex items-center justify-center cursor-pointer`}
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </div>
                  <div
                    className={`${styles.input} !w-[120px] h-[35px] !bg-[#c80a0a] hover:bg-[#7d0909] border-none text-white flex items-center justify-center cursor-pointer`}
                    onClick={() => handleDelete()}
                  >
                    Delete
                  </div>
                </div>
              </Box>
            </Modal>
          )}
        </Box>
        </>
      )}
    </div>
  );
};

export default AllUsers;

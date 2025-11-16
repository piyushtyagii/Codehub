import React, { FC, useEffect, useState } from "react";
import Image from "next/image";
import { AiOutlineCamera } from "react-icons/ai";
import avatarIcon from "../../public/assets/user.png";
import { useEditProfileMutation, useUpdateAvatarMutation, useUpdatePasswordMutation } from "@/redux/features/user/userApi";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import { styles } from "../styles/style";
import toast from "react-hot-toast";
type Props = {
  avatar: string | null;
  user: any;
};

const ProfileInfo: FC<Props> = ({ avatar, user }) => {
  const [name, setName] = useState(user && user.name);
  const [updateAvatar, { isSuccess, error }] = useUpdateAvatarMutation();
  const [editProfile,{isSuccess:success,error:updateError}] = useEditProfileMutation();
  const [loadUser, setLoadUser] = useState(false);
  const {} = useLoadUserQuery(undefined, { skip: loadUser ? false : true });

  const imageHandler = async (e: any) => {
    const file = e.target.files[0];
    if(!file) return;

    //CHECK FILE SIZE BECAUSE CLOUDINARY FREE PLAN ALLOW ONLY 10MB PER IMAGE BY DEFAULT

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async ()=>{
      const avatar  = reader.result;
      await updateAvatar(avatar);
    }
  };
  useEffect(() => {
    if (isSuccess || success) {
      setLoadUser(true);
    }
    if (error || updateError) {
      console.log(error);
    }
    if(success){
      toast.success("Profile updated successfully")
    }
  }, [isSuccess,error,updateError,success]);
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if(name !== ""){
      await editProfile({
        name:name
      })
    }
  };
  return (
    <>
      <div className="w-full flex justify-center">
        <div className="relative">
          <Image
            src={user.avatar || avatar ? user.avatar.url || avatar : avatarIcon}
            width={120}
            height={120}
            alt=""
            className="w-[120px] h-[120px] cursor-pointer border-[3px] border-[#37a39a] rounded-full"
            priority
          />
          <input
            type="file"
            name=""
            id="avatar"
            className="hidden"
            onChange={imageHandler}
            accept="image/png,image/jpg,image/jpeg,image/webp"
            
          />
          <label htmlFor="avatar" className="">
            <div className="w-[30px] h-[30px] bg-slate-900 rounded-full absolute bottom-2 right-2 flex items-center justify-center cursor-pointer">
              <AiOutlineCamera size={20} className="z-1" />
            </div>
          </label>
        </div>
      </div>
      <br />
      <br />
      <div className="w-full pl-6 800px:pl-10">
        <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center">
          <div className="800px:w-[50%] m-auto pb-4 flex flex-col justify-center items-center">
            <div className="w-[100%]">
              <label htmlFor="" className="block pb-2 text-black dark:text-white">
                Full Name
              </label>
              <input
                type="text"
                className={`${styles.input} !w-[95%] mb-4 800px:mg-0`}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="w-[100%] pt-2 text-black dark:text-white">
              <label htmlFor="" className="block pb-2">
                Email Address
              </label>
              <input
                type="text"
                className={`${styles.input} !w-[95%] mb-1 800px:mg-0`}
                readOnly
                value={user?.email}
              />
            </div>
            <div className="w-[100%] pt-2 flex items-center justify-center">
              <input
              type="submit"
              required
              value="Update"
              className={`w-full 800px:w-[250px] h-[40px] border border-[#37a39a] text-center dark:text-[#fff] text-black rounded-[3px] mt-8 cursor-pointer bg-transparent transition-all duration-300 ${name===user?.name ? "opacity-30 cursor-not-allowed":"opacity-100 hover:bg-[#37a39a]"}`}
              disabled={name === user?.name}
            />
            </div>
            
          </div>
        </form>
        <br />
      </div>
    </>
  );
};

export default ProfileInfo;

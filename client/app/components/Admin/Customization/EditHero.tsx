import { AiOutlineCamera } from "react-icons/ai";
import { useEditLayoutMutation, useGetHeroDataQuery } from "../../../../redux/features/layout/layoutApi";
import React, { FC, useEffect, useState } from "react";
import { styles } from "@/app/styles/style";
import toast from "react-hot-toast";
import logo from "../../../../public/assets/logo.png"
import Loader from "../../loader/Loader";

type Props = {};

const EditHero: FC<Props> = (Props) => {
  const [image, setImage] = useState<any>("");
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const { data,refetch } = useGetHeroDataQuery("Banner",{refetchOnMountOrArgChange:true});
  const [editLayout,{isLoading,isSuccess,error}] = useEditLayoutMutation();

  useEffect(() => {
    if (data) {
      console.log(data);
      setTitle(data?.layout?.banner.title);
      setSubTitle(data?.layout?.banner.subTitle);
      setImage(data?.layout?.banner?.image?.url);
    }
    if(isSuccess){
      refetch();
      toast.success("Hero Updated successfully");
    }
    if(error){
      if("data" in error){
        const errorData = error as any;
        toast.error(errorData?.data?.message)
      }
    }
  }, [data,isSuccess,error]);
  const handleUpdate = (e: any) => { const file = e.target.files[0];
    if(!file) return;

    //CHECK FILE SIZE BECAUSE CLOUDINARY FREE PLAN ALLOW ONLY 10MB PER IMAGE BY DEFAULT

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async ()=>{
      const img  = reader.result;
      setImage(img);
    }
  };

  const handleEdit = async () => {
    const data={image,title,subTitle};
    console.log(data)
    await editLayout({type:"Banner",image,title,subTitle})
  };
  return (
    <>
    {
      isLoading?(<Loader/>):(<>
    <div className="flex items-center justify-center dark:text-white text-black">
          <h1 className="text-[23px] font-[800] mt-[-100px]">Create course</h1>
        </div>
      <div className="w-full">
        <div className="absolute flex flex-row items-center justify-between top-[100px] 1000px:top-[unset] 1500px:h-[700px] 1500px:w-[80%] 1100px:h-[500px] 1100px:w-[500px] h-[50vh] hero_animation rounded-[50%] 1100px:left[18rem] 1500px:left-[21rem]">
          <div className="1000px:w-[40%] flex flex-row 1000px:min-h-screen items-center justify-end pt-[70px] 1000px:pt-[0] z-10">
            <div className="relative flex items-center justify-end">
              <img
                src={image?image:"/assets/logo.png"}
                alt=""
                className="object-contain 1100px:max-w-[90%] w-[90%] 1500px:max-w-[85%] h-[auto] z-[10]"
              />
              <input
                type="file"
                name=""
                id="banner"
                accept="image/*"
                onChange={handleUpdate}
                className="hidden"
                required
              />
              <label
                htmlFor="banner"
                className="absolute bottom-0 right-0 z-20"
              >
                <AiOutlineCamera className="dark:text-white text-black text-[18px] cursor-pointer" />
              </label>
            </div>
          </div>
          <div className="1000px:w-[60%] flex flex-col items-center justify-evenly 1000px:mt-[0px] text-center 1000px:text-left mt-[150px]">
            <textarea
              name=""
              id=""
              className="dark:text-white text-[#000000c7] text-[30px] px-3 w-full 1000px:text-[70px] font-[600] font-Josefine py-2 1000px:leading-[75px] bg-transparent border-none 1500px:w-[70%] "
              value={title}
              onChange={(e:any) => {
                setTitle(e.target.value);
              }}
              rows={5}
            ></textarea>
            <br />
            <textarea
              name=""
              id=""
              className="dark:text-white text-[#000000c7] font-Josefin font-[600] text-[18px] 1500px:!w-[55%] 1100px:!w-[74%] bg-transparent"
              value={subTitle}
              onChange={(e:any)=>setSubTitle(e.target.value)}
              rows={3}
            ></textarea>
            <br />
            <br />
            <br />
          </div>
          <div
            className={`${
              styles.button
            } !w-[100px] !min-h-[40px] !h-[40px] dark:text-white text-black bg-[#cccccc34] ${
              data?.layout?.banner?.title !== title ||
              data?.layout?.banner?.subTitle !== subTitle ||
              data?.layout?.banner?.image?.url !== image
                ? "!cursor-pointer !bg-[#42d383]"
                : "!cursor-not-allowed"
            } !rounded absolute bottom-12 right-12`}
            onClick={
              data?.layout?.banner?.title !== title ||
              data?.layout?.banner?.subTitle !== subTitle ||
              data?.layout?.banner?.image?.url !== image
                ? handleEdit
                : () => null
            }
          >
            Save
          </div>
        </div>
      </div>
    </>)
    }
    </>
  );
};

export default EditHero;

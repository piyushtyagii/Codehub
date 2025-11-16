import { styles } from "@/app/styles/style";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import React, { FC, useEffect, useState } from "react";
import { GoDotFill } from "react-icons/go";

type Props = {
  courseInfo: any;
  setCourseInfo: React.Dispatch<React.SetStateAction<any>>;
  active: number;
  setActive: React.Dispatch<React.SetStateAction<any>>;
};

const CourseInformation: FC<Props> = ({
  courseInfo,
  setCourseInfo,
  active,
  setActive,
}) => {
  const [dragging, setDragging] = useState(false);
  const { data } = useGetHeroDataQuery("Categories", {});

  const [categories, setCategories] = useState<string[]>([]);
  const [isCategoryOpen,setCategoryOpen] = useState(false);

  useEffect(() => {
    if (data) {
      console.log("data",data);
      setCategories(data.layout.categories);
      console.log("categories",categories);
    }
  }, [data]);
  const handleSubmit = (e: any) => {
    e.preventDefault();
    setActive(active + 1);
  };

  const handleFileChange = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        if (reader.readyState === 2) {
          setCourseInfo({ ...courseInfo, thumbnail: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };
  const handleDragOver = (e: any) => {
    e.preventDefault();
    setDragging(true);
  };
  const handleDragLeave = (e: any) => {
    e.preventDefault();
    setDragging(false);
  };
  const handleDrop = (e: any) => {
    {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];

      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          setCourseInfo({ ...courseInfo, thumbnail: reader.result });
        };
        reader.readAsDataURL(file);
      }
    }
  };
  const handleCategory = (item:any)=>{
    if(categories.includes(item)){
      setCategories(categories.filter((i:any)=> i!==item))
      console.log("categoroies",categories)
    }else{
      setCategories([...categories,item])
    }
  }
  return (
    <div className="w-[80%] m-auto mt-24">
      <form onSubmit={handleSubmit} className={`${styles.label}`}>
        <div>
          <label htmlFor="" className={`${styles.label}`}>
            Course Name
          </label>
          <input
            type="name"
            name=""
            required
            value={courseInfo.name}
            onChange={(e: any) => {
              setCourseInfo({ ...courseInfo, name: e.target.value });
            }}
            id="name"
            placeholder="Codehub is made using MERN stack with next13"
            className={`${styles.input}`}
          />
        </div>
        <br />
        <div className="mb-5">
          <label htmlFor="" className={`${styles.label}`}>
            Course Description
          </label>
          <textarea
            name=""
            id=""
            cols={30}
            rows={8}
            placeholder="Write something amazing"
            value={courseInfo.description}
            onChange={(e: any) => {
              setCourseInfo({ ...courseInfo, description: e.target.value });
            }}
            className={`${styles.input} !h-min !py-2`}
          ></textarea>
        </div>
        <br />
        <div className="w-full flex justify-between">
          <div className="w-[45%]">
            <label htmlFor="" className={`${styles.label}`}>
              Course Price
            </label>
            <input
              type="number"
              name=""
              required
              value={courseInfo.price}
              onChange={(e: any) => {
                setCourseInfo({ ...courseInfo, price: e.target.value });
              }}
              id="price"
              placeholder="500"
              className={`${styles.input}`}
            />
          </div>
          <div className="w-[45%]">
            <label htmlFor="" className={`${styles.label}`}>
              Estimate Price
            </label>
            <input
              type="number"
              name=""
              required
              value={courseInfo.estimatePrice}
              onChange={(e: any) => {
                setCourseInfo({ ...courseInfo, estimatePrice: e.target.value });
              }}
              id="price"
              placeholder="700"
              className={`${styles.input}`}
            />
          </div>
        </div>
        <br />
        <div className="w-full mt-5 flex justify-between">
          <div className="w-[45%]">
            <label htmlFor="email" className={`${styles.label}`}>
              Course tags
            </label>
            <input
              type="text"
              required
              name=""
              value={courseInfo.tags}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, tags: e.target.value })
              }
              id="tags"
              placeholder="MERN,Socket.io,Nextjs,tailwindCss"
              className={`${styles.input}`}
            />
          </div>
          <div className="w-[50%]">
            <label htmlFor="" className={`${styles.label}`}>
              Course Category
            </label>
            <select
              name=""
              id=""
              className={`${styles.input} `}
              value={courseInfo?.categories || ""}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, categories: e.target.value })
              }
            >
              {categories.map((item:any)=>(
              <option className="text-black dark:text-white bg-black dark:bg-black" value={item.title} key={item._id}>{item.title}</option>
            ))}
            </select>
          </div>
        </div>
        <div className="w-full mt-5 flex justify-between">
          <div className="w-[45%]">
            <label htmlFor="" className={`${styles.label}`}>
              Course Level
            </label>
            <select
              name=""
              id=""
              className={`${styles.input}`}
              value={courseInfo?.courseLevel || ""}
              onChange={(e: any) => {
                setCourseInfo({ ...courseInfo, courseLevel: e.target.value });
              }}
            >
              <option
                value=""
                className="text-black dark:text-white bg-black dark:bg-black"
              >
                {" "}
                Select Course Level
              </option>
              <option
                className="text-black dark:text-white bg-white dark:bg-black"
                value="Beginner"
              >
                Beginner
              </option>

              <option
                className="text-black dark:text-white bg-black dark:bg-black"
                value="Intermediate"
              >
                Intermediate
              </option>

              <option
                className="text-black dark:text-white bg-black dark:bg-black"
                value="Advanced"
              >
                Advanced
              </option>
            </select>
          </div>
          <div className="w-[50%]">
            <label htmlFor="" className={`${styles.label}`}>
              Demo Url
            </label>
            <input
              type="text"
              name=""
              required
              value={courseInfo.demoUrl}
              onChange={(e: any) => {
                setCourseInfo({ ...courseInfo, demoUrl: e.target.value });
              }}
              id="demoUrl"
              placeholder="ee93of"
              className={`${styles.input}`}
            />
          </div>
        </div>
        <div className="w-full">
          <input
            type="file"
            accept="image/e"
            id="file"
            className="hidden "
            onChange={handleFileChange}
          />
          <label
            htmlFor="file"
            className={`w-full mt-5 min-h-[10vh] dark:border-white border-[#00000026] p-3 border flex items-center justify-center ${
              dragging ? "bg-blue-500" : "bg-transparent"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {courseInfo.thumbnail ? (
              <img
                src={courseInfo.thumbnail}
                alt=""
                className="max-h-full w-full object-cover"
              />
            ) : (
              <span className="text-black dark:text-white">
                Drag and drop your thumbnail here or click to browse
              </span>
            )}
          </label>
        </div>
        <div className="w-full flex items-center justify-end">
          <input
            type="submit"
            value="Next"
            className="w-full 800px:w-[180px] h-[40px] bg-[#37a39a] text-center text-[#fff] rounded mt-8 cursor-pointer"
          />
        </div>
      </form>
    </div>
  );
};

export default CourseInformation;

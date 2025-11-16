import { styles } from "@/app/styles/style";
import React, { FC, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineDelete, AiOutlinePlusCircle } from "react-icons/ai";
import { BsLink45Deg, BsPencil } from "react-icons/bs";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

type Props = {
  active: number;
  setActive: React.Dispatch<React.SetStateAction<number>>;
  courseContentData: any;
  setCourseContentData: React.Dispatch<React.SetStateAction<any>>;
  handleSubmit: any;
};

const CourseContent: FC<Props> = ({
  courseContentData,
  setCourseContentData,
  active,
  setActive,
  handleSubmit: handleCourseSubmit,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(
    Array(courseContentData.length).fill(false) //no contentData is collapsed..that's why false
  );

  const [activeSection, setActiveSection] = useState(1);

  const handleSubmit = (e: any) => {
    e.preventDefault();
  };
  const handleCollapseToggle = (index: number) => {
    const updatedCollapsed = [...isCollapsed];
    updatedCollapsed[index] = !updatedCollapsed[index];
    setIsCollapsed(updatedCollapsed);
  };

  const handleRemoveLink = (index: number, linkindex: number) => {
    const updatedData = [...courseContentData];
    updatedData[index].links.splice(linkindex, 1);
    setCourseContentData(updatedData);
  };
  const handleAddLink = (index: number) => {
    const updatedData = [...courseContentData];
    updatedData[index].links.push({ title: "", url: "" });
    setCourseContentData(updatedData);
  };

  const newContentHandler = (item: any) => {
    if (
      item.title === "" ||
      item.description === "" ||
      item.videoUrl === "" ||
      item.links[0].title === "" ||
      item.links[0].url === ""
    ) {
      toast.error("Please fill all the fields first");
    } else {
      let newVideoSection = "";
      if (courseContentData.length > 0) {
        const lastVideoSection =
          courseContentData[courseContentData.length - 1].videoSection;

        //use the last video section if available,else the user input
        if (lastVideoSection) {
          newVideoSection = lastVideoSection;
        }
      }
      const newContent = {
        videoUrl: "",
        title: "",
        description: "",
        videoSection: newVideoSection,
        links: [{ title: "", url: "" }],
      };
      setCourseContentData([...courseContentData, newContent]);
    }
  };

  const addNewSection = () => {
    if (
      courseContentData[courseContentData.length - 1].title === "" ||
      courseContentData[courseContentData.length - 1].description === "" ||
      courseContentData[courseContentData.length - 1].videoUrl === "" ||
      courseContentData[courseContentData.length - 1].links[0].title === "" ||
      courseContentData[courseContentData.length - 1].links[0].title === ""
    ) {
      toast.error("Please fill all the fields");
    } else {
      setActiveSection(activeSection + 1);
      const newContent = {
        videoUrl: "",
        title: "",
        description: "",
        videoLength:"",
        videoSection: `Untitled Section ${activeSection}`,
        links: [{ title: "", url: "" }],
      };
      setCourseContentData([...courseContentData, newContent]);
    }
  };
  const prevButton = () => {
    setActive(active - 1);
  };
  const nextButton = () => {
    if (
      courseContentData[courseContentData.length - 1].title === "" ||
      courseContentData[courseContentData.length - 1].description === "" ||
      courseContentData[courseContentData.length - 1].videoUrl === "" ||
      courseContentData[courseContentData.length - 1].links[0].title === "" ||
      courseContentData[courseContentData.length - 1].links[0].title === ""
    ) {
      toast.error("Section cannot be empty");
    } else {
      setActive(active + 1);
      handleCourseSubmit();
    }
  };
  return (
    <div className="w-[80%] m-auto mt-24 p-3">
      <form onSubmit={handleSubmit} className="">
        {courseContentData?.map((item: any, index: number) => {
          const showSectionInput =
            index === 0 ||
            item.videoSection !== courseContentData[index - 1].videoSection; //if this is same videoSection or new,if new add some margin
          return (
            <>
              <div
                className={`w-full bg-[#cdc8c817] p-4 ${
                  showSectionInput ? "mt-18" : "mb-0"
                }`}
              >
                {showSectionInput && ( //for new section
                  <div className="w-full flex items-center">
                    <input
                      type="text"
                      className={`text-[20px] ${
                        item.videoSection === "Untitled Section"
                          ? "w-[170px]"
                          : "w-min"
                      } font-Poppins cursor-pointer dark:text-white text-black bg-transparent outline-none`}
                      value={item.videoSection}
                      onChange={(e) => {
                        const value = e.target.value;
                        const updatedData = courseContentData.map(
                          (item: any, i: number) =>
                            i === index
                              ? { ...item, videoSection: value }
                              : item
                        );
                        setCourseContentData(updatedData);
                      }}
                    />
                    <BsPencil className="cursor-pointer dark:text-white text-black" />
                    <br />
                  </div>
                )}
                <div className="flex w-full items-center justify-between my-0">
                  {isCollapsed[index] ? ( //if user collapsed the video section , only title will be visible
                    <>
                      {item.title ? (
                        <p className="font-Poppins dark:text-white text-black">
                          {index + 1}. {item.title}
                        </p>
                      ) : (
                        <></>
                      )}
                    </>
                  ) : (
                    <div></div>
                  )}
                  {/* //arrow button for collapsed video content */}
                  <div className="flex items-center">
                    <AiOutlineDelete
                      className={`dark:text-white text-[20px] mr-2 text-black ${
                        index > 0 ? "cursor-pointer" : "cursor-no-drop"
                      }`}
                      onClick={() => {
                        if (index > 0) {
                          const updatedData = [...courseContentData];
                          updatedData.splice(index, 1);
                          setCourseContentData(updatedData);
                        }
                      }}
                    />
                    <MdOutlineKeyboardArrowDown
                      fontSize="large"
                      className="dark:text-white text-black"
                      style={{
                        transform: isCollapsed[index]
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                      onClick={() => {
                        handleCollapseToggle(index);
                      }}
                    />
                  </div>
                </div>
                {!isCollapsed[index] && (
                  <>
                    <div className="my-3">
                      <label htmlFor="" className={`${styles.label}`}>
                        Video Title
                      </label>
                      <input
                        type="text"
                        placeholder="Project Plan..."
                        className={`${styles.input}`}
                        value={item.title}
                        onChange={(e) => {
                          const value = e.target.value;
                          const updatedData = courseContentData.map(
                            (item: any, i: number) =>
                              i === index ? { ...item, title: value } : item
                          );
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className={`${styles.label}`}>
                        Video Url
                      </label>
                      <input
                        type="text"
                        placeholder="url.."
                        className={`${styles.input}`}
                        value={item.videoUrl}
                        onChange={(e) => {
                          const value = e.target.value;
                          const updatedData = courseContentData.map(
                            (item: any, i: number) =>
                              i === index ? { ...item, videoUrl: value } : item
                          );
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className={`${styles.label}`}>
                        Video Length (in minutes)
                      </label>
                      <input
                        type="number"
                        placeholder="20"
                        className={`${styles.input}`}
                        value={item.videoLength}
                        onChange={(e) => {
                          const value = e.target.value;
                          const updatedData = courseContentData.map(
                            (item: any, i: number) =>
                              i === index
                                ? { ...item, videoLength: value }
                                : item
                          );
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className={`${styles.label}`}>
                        Video Description
                      </label>
                      <textarea
                        rows={8}
                        cols={30}
                        placeholder="Description.."
                        className={`${styles.input} !h-min py-2`}
                        value={item.description}
                        onChange={(e) => {
                          const value = e.target.value;
                          const updatedData = courseContentData.map(
                            (item: any, i: number) =>
                              i === index
                                ? { ...item, description: value }
                                : item
                          );
                          setCourseContentData(updatedData);
                        }}
                      />
                      <br />
                    </div>
                    {item?.links.map((link: any, linkindex: number) => (
                      <div className="mb-3 block" key={linkindex}>
                        <div className="w-full flex items-center justify-between">
                          <label htmlFor="" className={`${styles.label}`}>
                            Link {linkindex + 1}
                          </label>
                          <AiOutlineDelete
                            className={`${
                              linkindex === 0
                                ? "cursor-no-drop"
                                : "cursor-pointer"
                            } text-black dark:text-white text-[20px]`}
                            onClick={() => {
                              linkindex === 0
                                ? null
                                : handleRemoveLink(index, linkindex);
                            }}
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Source Code... {Link title}"
                          className={`${styles.input}`}
                          value={link.title}
                          onChange={(e) => {
                            const value = e.target.value;
                            const updatedData = courseContentData.map(
                              (item: any, i: number) =>
                                i === index
                                  ? {
                                      ...item,
                                      links: item.links.map(
                                        (link: any, j: number) =>
                                          j === linkindex
                                            ? { ...link, title: value }
                                            : link
                                      ),
                                    }
                                  : item
                            );
                            setCourseContentData(updatedData);
                          }}
                        />
                        <input
                          type="text"
                          placeholder="Source Code Url... {Link title}"
                          className={`${styles.input} mt-6`}
                          value={link.url}
                          onChange={(e) => {
                             const value = e.target.value;
                            const updatedData = courseContentData.map(
                              (item: any, i: number) =>
                                i === index
                                  ? {
                                      ...item,
                                      links: item.links.map(
                                        (link: any, j: number) =>
                                          j === linkindex
                                            ? { ...link, url: value }
                                            : link
                                      ),
                                    }
                                  : item
                            );
                            setCourseContentData(updatedData);
                          }}
                        />
                      </div>
                    ))}
                    <br />
                    {
                      //add links button
                      <div className="inline-block mb-4">
                        <p
                          className="flex items-center text-[18px] dark:text-white text-black cursor-pointer"
                          onClick={() => {
                            handleAddLink(index);
                          }}
                        >
                          <BsLink45Deg className="mr-2" /> Add Link
                        </p>
                      </div>
                    }
                  </>
                )}
                <br />
                {/* add new content */}
                {index === courseContentData.length - 1 && (
                  <div>
                    <p
                      className="flex item-center text-[18px] dark:text-white text-black cursor-pointer"
                      onClick={(e: any) => newContentHandler(item)}
                    >
                      <AiOutlinePlusCircle /> Add New Content
                    </p>
                  </div>
                )}
              </div>
            </>
          );
        })}
        <br />
        <div
          className="flex items-center text-[20px] dark:text-white text-black cursor-pointer"
          onClick={() => addNewSection()}
        >
          <AiOutlinePlusCircle className="mr-2" /> Add New Section
        </div>
      </form>
      <br />
      <div className="w-full flex items-center justify-between">
        <div
          className="w-full 800px:w-[180px] flex items-center justify-center h-[40px] bg-[#37a39a] text-centertext-[#fff] rounded mt-8 cursor-pointer"
          onClick={() => {
            prevButton();
          }}
        >
          Prev
        </div>
        <div
          className="w-full 800px:w-[180px] flex items-center justify-center h-[40px] bg-[#37a39a] text-centertext-[#fff] rounded mt-8 cursor-pointer"
          onClick={() => {
            nextButton();
          }}
        >
          Next
        </div>
      </div>
      <br />
      <br />
      <br />
    </div>
  );
};

export default CourseContent;

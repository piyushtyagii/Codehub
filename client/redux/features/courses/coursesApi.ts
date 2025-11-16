import { url } from "inspector";
import { apiSlice } from "../api/apiSlice";





export const courseApi = apiSlice.injectEndpoints({
    endpoints:(builder)=>({
        createCourse : builder.mutation({
            query:(data)=>({
                url:"createCourse",
                method:"POST",
                body:data,
                credentials:"include" as const,
            })
        }),
        getAllCourses : builder.query({
            query:()=>({
                url:"getAllCoursesForAdmin",
                method:"GET",
                credentials:"include" as const,
            })
        }),
        deleteCourse:builder.mutation({
            query:(id)=>({
                url:`deleteCourse/${id}`,
                method:"DELETE",
                credentials:"include" as const,
            })
        }),
        editCourse:builder.mutation({
            query:({id,data})=>({
                url:`editCourse/${id}`,
                method:"PUT",
                body:data,
                credentials:"include" as const
            })
        }),
        getUsersAllCourses:builder.query({
            query:()=>({
                url:"getAllCourses",
                method:"GET",
                credentials:"include" as const,
            })
        }),
        getCourseDetails:builder.query({
            query:(id)=>({
                url:`getCourse/${id}`,
                method:"GET",
                credentials:"include" as const
            })
        }),
        getCourseContent:builder.query({
            query:(id)=>({
                url:`getCourseContent/${id}`,
                method:"GET",
                credentials:"include" as const
            })
        }),
        addNewQuestion:builder.mutation({
            query:({question,courseId,contentId})=>({
                url:"addQuestion",
                body:{question,courseId,contentId},
                method:"PUT",
                credentials:"include" as const
            })
        }),
        addAnswerInQuestion:builder.mutation({
            query:({answer,courseId,contentId,questionId})=>({
                url:'addAnswer',
                body:{answer,courseId,contentId,questionId},
                method:"PUT",
                credentials:"include" as const
            })
        }),
        addreviewInCourse:builder.mutation({
            query:({courseId,comment,rating})=>({
                url:`addReview/${courseId}`,
                body:{comment,rating},
                method:"PUT",
                credentials:"include" as const,
            })
        }),
        addReplyinReview:builder.mutation({
            query:({comment, courseId, reviewId})=>({
                url:`addReplyToReview`,
                body:{
                    comment, courseId, reviewId
                },
                method:"PUT",
                credentials:"include" as const,
            })
        })
    })
})

export const {useCreateCourseMutation,useGetAllCoursesQuery,useDeleteCourseMutation,useEditCourseMutation,useGetUsersAllCoursesQuery,useGetCourseDetailsQuery,useGetCourseContentQuery,useAddNewQuestionMutation,useAddAnswerInQuestionMutation,useAddreviewInCourseMutation,useAddReplyinReviewMutation} = courseApi;
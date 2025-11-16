import { apiSlice } from "../api/apiSlice";

export const analyticsApi = apiSlice.injectEndpoints({
    endpoints:(builder) =>({
        getCoursesAnalytics:builder.query({
            query:()=>({
                url:"getCoursesAnalytics",
                method:"GET",
                credentials:"include" as const,
            })
        }),
         getUsersAnalytics:builder.query({
            query:()=>({
                url:"getUsersAnalytics",
                method:"GET",
                credentials:"include" as const,
            })
        }),
         getOrdersAnalytics:builder.query({
            query:()=>({
                url:"getOrdersAnalytics",
                method:"GET",
                credentials:"include" as const,
            })
        })
    })
})

export const {useGetCoursesAnalyticsQuery,useGetUsersAnalyticsQuery,useGetOrdersAnalyticsQuery} = analyticsApi;
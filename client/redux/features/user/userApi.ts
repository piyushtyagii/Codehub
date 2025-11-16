import { apiSlice } from "../api/apiSlice";


export const userApi = apiSlice.injectEndpoints({
    endpoints:(builder) =>({
        updateAvatar : builder.mutation({
            query : (avatar) =>({
                url:"updateProfilePicture",
                method:"POST",
                body:{avatar},
                credentials:"include" as const
            })
        }),
        editProfile : builder.mutation({
            query : ({name}) =>({
                url:"updateUserInfo",
                method:"PUT",
                body:{name},
                credentials:"include" as const
            })
        }),
         updatePassword : builder.mutation({
            query : ({oldPassword,newPassword}) =>({
                url:"updateUserPassword",
                method:"PUT",
                body:{oldPassword,newPassword},
                credentials:"include" as const
            })
        }),
        getAllUsers:builder.query({
            query:()=>({
                url:"getAllUsers",
                method:"GET",
                credentials:"include" as const
            })
        }),
        deleteUser:builder.mutation({
            query:(id)=>({
                url:`deleteUser/${id}`,
                method:"DELETE",
                credentials:"include" as const
            })
        }),
        updateUserRole:builder.mutation({
            query:({email,role})=>({
                url:`updateUserRole`,
                method:"PUT",
                body:{email,role},
                credentials:"include" as const
            })
        })
    })
})

export const {useUpdateAvatarMutation,useEditProfileMutation,useUpdatePasswordMutation,useGetAllUsersQuery,useDeleteUserMutation,useUpdateUserRoleMutation} = userApi;
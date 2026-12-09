import type { ApiResponse } from "../types/api.types"
import type { Blog } from "../types/blog.types"
import api from "./api"

export const getBlogs = async () => {
    const res = await api.get<ApiResponse<Blog[]>>("/Blogs")
    return (await res).data
}

export const getBlogsById = async (id: number) => {
    const Response = await api.get<ApiResponse<Blog>>(`/blogs/${id}`)
    return Response.data
    
}
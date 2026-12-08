import { prisma } from "../../../lib/prisma";
import { IBlog } from "./blogs.Interface";

const createBlogsDB = async (payload: IBlog) => {
    const { title, description, image, category, author } = payload;
    const result = await prisma.blog.create({
      data: {
        title,
        description,
        image,
        category,
        author,
      },
    });
    return result;
} 

const getBlogsDB = async () => {
    const result = await prisma.blog.findMany({
        orderBy: {
            id : "asc"
        }
    })
    return result
}

const getSingleBlogDB = async (id: number) => {
  const blog = await prisma.blog.findUnique({
    where: {
      id,
    },
  });

  return blog;
};

export const blogService = {
  createBlogsDB,
  getBlogsDB,
  getSingleBlogDB,
};

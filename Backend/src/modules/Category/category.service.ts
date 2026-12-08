import { prisma } from "../../../lib/prisma"

const getCategoryDB = async () => {
    const result = await prisma.category.findMany({
        orderBy: {
            id : "asc"
        }
    })
    return result
}

export const categoryService = {
    getCategoryDB
}
import { prisma } from "../../../lib/prisma"

const getOffersDB = async () => { 
    const result = await prisma.offer.findMany({
        orderBy: {
             id : "asc"
         }
    })
    return result
}

export const offerServie = {
    getOffersDB
}
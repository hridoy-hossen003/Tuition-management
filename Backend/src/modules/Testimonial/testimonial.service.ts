
import { prisma } from "../../../lib/prisma"
import { iTestimonial } from "./testimonial.Interface"

const testimonialCreateDB = async (payload:iTestimonial) => {
    const { name, area, message, type, image } = payload
    const result = await prisma.testimonial.create({
      data: {
        name,
        area,
        message,
        type,
        image,
      },
    });
    return result
}

const getTestimonialDB = async () => {
    const result = await prisma.testimonial.findMany({
        orderBy: {
            id : "asc"
        }
    })
    return result
}

export const testimonialService = {
    testimonialCreateDB,
    getTestimonialDB
}
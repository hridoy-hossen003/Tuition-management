import { TestimonialType } from "../../../prisma/generated/prisma/enums";

export interface iTestimonial {
  name: string;
  area: string;
  message: string;
  type: TestimonialType;
  image?: string;
}

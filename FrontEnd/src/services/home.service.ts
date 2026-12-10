import api from "./api";
import type { ApiResponse } from "../types/api.types";
import type { Category, Offer, Stats, Testimonial } from "../types/home.types";

export const getStats = async () => {
  const res = await api.get<ApiResponse<Stats>>("/stats");
  return res.data.data;
};

export const getCategories = async () => {
  const res = await api.get<ApiResponse<Category[]>>("/categories");
  return res.data.data;
};
import type { JobLocation } from "../types/home.types";

export const getJobLocations = async () => {
  const res = await api.get<ApiResponse<JobLocation[]>>("/jobs/locations");
  return res.data.data;
};

export const getTestimonials = async (type?: "GUARDIAN" | "TUTOR") => {
  const res = await api.get<ApiResponse<Testimonial[]>>("/testimonials", {
    params: type ? { type } : {},
  });
  return res.data.data;
};

export const getOffers = async () => {
  const res = await api.get<ApiResponse<Offer[]>>("/offers");
  return res.data.data;
};

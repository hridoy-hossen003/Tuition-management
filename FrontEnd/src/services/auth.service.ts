import type { ApiResponse } from "../types/api.types";
import api from "./api";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "GUARDIAN" | "TUTOR" | "ADMIN";
}

interface AuthResponse {
  user: AuthUser;
}

export const signUp = async (userData: {
  name: string;
  gender: string;
  phone: string;
  email: string;
  password: string;
  city: string;
  location: string;
  role: "GUARDIAN" | "TUTOR";
}) => {
  const Response = await api.post<ApiResponse<AuthResponse>>(
    "/auth/signin",
    userData,
  );
  return Response.data;
};

export const signIn = async (credentials: {
    email: string,
    password : string
}) => {
    const res = await api.post<ApiResponse<AuthResponse>>(
        "/auth/signup",
        credentials
    );
    return res.data
}
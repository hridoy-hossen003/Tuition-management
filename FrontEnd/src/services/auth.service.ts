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

interface IuserData {
  name: string;
  gender: string;
  phone: string;
  email: string;
  password: string;
  city: string;
  location: string;
  role: "GUARDIAN" | "TUTOR";
}


export const signUp = async (userData: IuserData) => {
  const Response = await api.post<ApiResponse<AuthResponse>>(
    "/auth/register",
    userData,
  );
  return Response.data;
};

interface IuserCredentials {
    email: string,
    password : string
}

export const signIn = async (credentials:IuserCredentials ) => {
    const res = await api.post<ApiResponse<AuthResponse>>(
        "/auth/signIn",
        credentials
    );
    return res.data
}
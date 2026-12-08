import { prisma } from "../../lib/prisma";
import config from "../config";
import { authInterface } from "./auth.Interface";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken"

const signUpUserDB = async (payload: authInterface) => {
  const { name, gender, phone, email, city, location, password, role } =
    payload;
  if (role !== "GUARDIAN" && role !== "TUTOR") {
    throw new Error("Invalid role, roles can only be 'GUARDIAN' or 'TUTOR'");
  }

  const isExistingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (isExistingUser) {
    throw new Error("User is already Exists");
  }

  const hashPassword = await bcrypt.hash(
    password,
    Number(config.PASSWORD_SOLT_ROUND),
  );
  const result = await prisma.user.create({
    data: {
      name,
      gender,
      phone,
      email,
      city,
      location,
      password: hashPassword,
      role,
    },
    omit: {
      password: true,
    },
  });

  return result;
};

const signInUserDB = async (payload: { email: string; password: string }) => {
  const { email, password } = payload;
  const isValidUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });
    if (!isValidUser) {
        throw new Error("User not exist please sign up first.")
    }

    const isValidPassword = await bcrypt.compare(password, isValidUser.password)
    if (!isValidPassword) {
        throw new Error("Incorrect password !!");
    }

    const jwtPayload = {
      id: isValidUser.id,
      role: isValidUser.role,
    };

  const accessToken = jwt.sign(jwtPayload, config.JWT_ACCESS_SECRET as string, {
      expiresIn : config.JWT_ACCESS_EXPIRES_IN
    } as SignOptions);
  const refreshToken = jwt.sign(jwtPayload, config.JWT_REFRESH_SECRET as string, {
      expiresIn : config.JWT_REFRESH_EXPIRES_IN
  } as SignOptions);
  
  return {
    accessToken,
    refreshToken
 }
};

export const authService = {
  signUpUserDB,
  signInUserDB,
};

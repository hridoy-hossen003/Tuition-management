import { Gender, role } from "../../prisma/generated/prisma/enums";

export interface authInterface {
  name: string;
  gender: Gender;
  phone: string;
  email: string;
  city: string;
  location: string;
  password: string;
  role: role;
}

import { TuitionType, TutorPreference } from "../../../prisma/generated/prisma/enums";

export interface ICreateJob {
  categoryId: number;
  title: string;
  tuitionType: TuitionType
  salary: number;
  location: string;
  subjects: string;
  tutorPreference: TutorPreference
  daysPerWeek: number;
}

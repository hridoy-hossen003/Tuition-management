import { error } from "node:console";
import { prisma } from "../../../lib/prisma";
import {
  Prisma,
  TuitionType,
  TutorPreference,
} from "../../../prisma/generated/prisma/client";
import { ICreateJob } from "./job.Interface";
import status from "http-status";

const createJobsDB = async (payload: ICreateJob, guardianId: number) => {
  const {
    categoryId,
    title,
    tuitionType,
    salary,
    location,
    subjects,
    tutorPreference,
    daysPerWeek,
  } = payload;

  const categroy = await prisma.category.findUnique({
    where: {
      id: Number(categoryId),
    },
  });
  if (!categroy) {
    throw new Error("Category not found");
  }

  const result = await prisma.job.create({
    data: {
      guardianId,
      categoryId,
      title,
      tuitionType,
      salary,
      location,
      subjects,
      tutorPreference,
      daysPerWeek,
      status: "LIVE",
    },
  });

  return result;
};

const getAllJobsDB = async (query: Record<string, any>) => {
  const page = Number(query.page) > 0 ? Number(query.page) : 1;
  const limit = Number(query.limit) > 0 ? Number(query.limit) : 10;
  const skip = (page - 1) * limit;

  const { categoryId, tuitionType, tutorPreference, searchTerm } = query;

  const where: Prisma.JobWhereInput = { status: "LIVE" };

  if (categoryId) {
    where.categoryId = Number(categoryId);
  }

  if (tuitionType) {
    where.tuitionType = String(tuitionType).toUpperCase() as TuitionType;
  }

  if (tutorPreference) {
    where.tutorPreference = String(
      tutorPreference,
    ).toUpperCase() as TutorPreference;
  }

  if (searchTerm) {
    where.OR = [
      { location: { contains: String(searchTerm), mode: "insensitive" } },
      { subjects: { contains: String(searchTerm), mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.job.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: { category: true },
    }),
    prisma.job.count({ where }),
  ]);

  return {
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    data,
  };
};

const applyForJobsDB = async (jobId: number, tutorId: number) => {
    const job = await prisma.job.findUnique({
        where: {
            id : jobId
        }
    })
    if (!job) {
        throw new Error("Job not found")
    }

    if (job.status !== "LIVE") {
        throw new Error("This job is not open for applications");
    }
    const applied = await prisma.application.findUnique({
      where: {
        jobId_tutorId: { jobId, tutorId },
      },
    });

     if(applied) {
       throw new Error("You have already applied for this job");
    }

    const result = await prisma.application.create({
      data: {
        jobId,
        tutorId,
      },
    });   

    return {
        id: result.id,
        jobId,
        tutorId,
        status: result.status,
        createdAt : result.createdAt
    }


};

const getJobLocationsDB = async () => {
  const groups = await prisma.job.groupBy({
    by: ["location"],
    where: { status: "LIVE" },
    _count: { _all: true },
  });

  return groups
    .map((group) => ({ location: group.location, count: group._count._all }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);
};

export const jobService = {
  createJobsDB,
  applyForJobsDB,
  getJobLocationsDB, 
  getAllJobsDB,
};


import { prisma } from "../../../lib/prisma";

const getTutorDashboardDB = async (tutorId: number) => {
  const [applied, shortlisted, appointed, confirmed, cancelled] =
    await Promise.all([
      prisma.application.count({
        where: {
          tutorId,
          status: "APPLIED",
        },
      }),
      prisma.application.count({
        where: {
          tutorId,
          status: "SHORTLISTED",
        },
      }),
      prisma.application.count({
        where: {
          tutorId,
          status: "APPOINTED",
        },
      }),

      prisma.application.count({
        where: {
          tutorId,
          status: "CONFIRMED",
        },
      }),
      prisma.application.count({
        where: {
          tutorId,
          status: "CANCELLED",
        },
      }),
    ]);
  return {
    applied,
    shortlisted,
    appointed,
    confirmed,
    cancelled,
  };
};

const getGuardianDashboardDB = async (guardianId : number) => {
  const [pending, live, appointed, confirmed, cancelled] = await Promise.all([
    prisma.job.count({
      where: {
        guardianId,
        status: "PENDING",
      },
    }),
    prisma.job.count({
      where: {
        guardianId,
        status: "LIVE",
      },
    }),

    prisma.job.count({
      where: {
        guardianId,
        status: "APPOINTED",
      },
    }),

    prisma.job.count({
      where: {
        guardianId,
        status: "CONFIRMED",
      },
    }),
    prisma.job.count({
      where: {
        guardianId,
        status: "CANCELLED",
      },
    }),
  ]);

  return {
    pending,
    live,
    appointed,
    confirmed,
    cancelled,
  };
};

export const dashboardService = {
  getTutorDashboardDB,
  getGuardianDashboardDB,
};

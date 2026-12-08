import { prisma } from "../../../lib/prisma"

const getStateDB = async () => {
    const [
      totalTutors,
      totalGuardians,
      totalJobs,
      activeJobs,
      totalApplications,
    ] = await Promise.all([
      prisma.user.count({
        where: {
          role: "TUTOR",
        },
      }),
      prisma.user.count({
        where: {
          role: "GUARDIAN",
        },
      }),

        prisma.job.count({
            where: {
              status : "LIVE"
          }
        }),
        prisma.job.count(),

        prisma.application.count()
    ]);

    return {
      totalTutors,
      totalGuardians,
      totalJobs,
      activeJobs,
      totalApplications,
    };
}

export const stateService = {
    getStateDB
}
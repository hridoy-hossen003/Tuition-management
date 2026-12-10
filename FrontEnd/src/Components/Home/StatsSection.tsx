import { BriefcaseBusiness, FileText, GraduationCap, Users } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { getStats } from "../../services/home.service";


const StatsSection = () => {
  const { data } = useApi(getStats);

  const items = [
    { icon: GraduationCap, label: "Active Tutors", value: data?.totalTutors },
    { icon: BriefcaseBusiness, label: "Live Tuition Jobs", value: data?.activeJobs },
    { icon: Users, label: "Happy Guardians", value: data?.totalGuardians },
    { icon: FileText, label: "Applications", value: data?.totalApplications },
  ];

  return (
    <section className="bg-base-200 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 gap-4 rounded-2xl bg-brand p-6 text-white md:grid-cols-4">
          {items.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon size={36} />
              <div>
                <p className="text-2xl font-bold">{value ?? "-"}</p>
                <p className="text-sm text-white/90">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
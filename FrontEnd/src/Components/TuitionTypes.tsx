import { GraduationCap, Laptop, Package, School, UserCheck } from "lucide-react";

const types = [
  { icon: School, title: "Home Tutoring", text: "Home tutoring allows students to learn various subjects in their own home." },
  { icon: Users2(), title: "Group Tutoring", text: "Group tutoring allows students to learn together and solve problems at an affordable cost." },
  { icon: Laptop, title: "Online Tutoring", text: "Hire the best tutors from anywhere and take online classes using tools such as Google Meet or Zoom." },
  { icon: Package, title: "Package Tutoring", text: "Package tutoring helps students complete their studies within a specific time frame." },
  { icon: UserCheck, title: "Shadow Tutoring", text: "The tutor will help the student manage school, routine and simple daily needs." },
];

function Users2() {
  return GraduationCap;
}

const TuitionTypes = () => {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-8 text-center text-2xl font-bold">Tuition Types</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {types.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-xl border border-brand/30 bg-base-100 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10">
                <Icon className="text-brand" />
              </div>
              <div>
                <h3 className="font-semibold text-brand">{title}</h3>
                <p className="mt-1 text-sm text-base-content/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TuitionTypes;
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
        <h2 className="mb-10 text-center text-2xl font-bold">Tuition Types</h2>

        {/* Top 2x2 Grid + Centered 5th Card */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {types.map(({ icon: Icon, title, text }, index) => {
            const isLastOdd = types.length % 2 !== 0 && index === types.length - 1;

            return (
              <div
                key={title}
                className={
                  isLastOdd
                    ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.75rem)]"
                    : ""
                }
              >
                <div className="flex h-full items-center gap-6 rounded-xl border border-brand/40 bg-base-100 px-6 py-7 transition-shadow duration-200 hover:shadow-sm">
                  {/* Left Circular Icon Badge */}
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand/10">
                    <Icon className="h-9 w-9 text-brand" strokeWidth={1.75} />
                  </div>

                  {/* Right Title & Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-brand">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-base-content/70">
                      {text}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TuitionTypes;
interface Step {
  title: string;
  text: string;
}

interface Props {
  title: string;
  subtitle: string;
  steps: Step[];
  gray?: boolean;
}

const HowItWorks = ({ title, subtitle, steps, gray }: Props) => {
  return (
    <section className={`py-12 ${gray ? "bg-base-200" : ""}`}>
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-bold">{title}</h2>
        <p className="mt-1 mb-8 text-center text-sm text-base-content/60">{subtitle}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-xl bg-base-100 p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand font-bold text-white">
                {index + 1}
              </div>
              <h3 className="font-semibold text-brand">{step.title}</h3>
              <p className="mt-1 text-sm text-base-content/70">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
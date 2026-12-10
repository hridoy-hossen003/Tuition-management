import React, { useEffect, useRef, useState } from "react";

export interface Step {
  title: string;
  text: string;
  image?: string;
}

interface Props {
  title: string;
  subtitle: string;
  steps: Step[];
  gray?: boolean;
}

const HowItWorks = ({ title, subtitle, steps, gray }: Props) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  // Trigger entrance & line flow animations when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`overflow-hidden py-16 ${gray ? "bg-base-200" : "bg-base-100"}`}
    >
      {/* Inline Keyframes for Traveling Blue Connector Pulse */}
      <style>{`
        @keyframes connectorFlow {
          0% {
            stroke-dashoffset: 360;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        .animate-connector-flow {
          stroke-dasharray: 85 275;
          animation: connectorFlow 2.6s linear infinite;
        }
      `}</style>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Heading */}
        <div
          className={`text-center transition-all duration-700 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-2 mb-12 text-sm text-base-content/60 sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Zigzag Steps Container */}
        <div className="relative flex flex-col gap-10 md:gap-12">
          {steps.map((step, index) => {
            const isEven = index % 2 === 1; // 0 -> Left, 1 -> Right, 2 -> Left
            const isLast = index === steps.length - 1;

            return (
              <div key={step.title} className="relative w-full">
                {/* Step Card */}
                <div
                  style={{ transitionDelay: `${index * 180}ms` }}
                  className={`group relative z-10 w-full rounded-2xl border border-brand/30 bg-base-100 p-6 shadow-[0_8px_28px_rgba(0,115,198,0.08)] transition-all duration-700 ease-out hover:-translate-y-1 hover:border-brand hover:shadow-[0_14px_34px_rgba(0,115,198,0.16)] sm:p-8 md:w-[58%] ${
                    isEven ? "md:ml-auto" : "md:mr-auto"
                  } ${
                    inView
                      ? "translate-x-0 translate-y-0 opacity-100"
                      : isEven
                      ? "translate-y-6 opacity-0 md:translate-x-10 md:translate-y-0"
                      : "translate-y-6 opacity-0 md:-translate-x-10 md:translate-y-0"
                  }`}
                >
                  <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
                    {/* Left Visual: Custom Illustration if provided, otherwise Animated Step Badge */}
                    {step.image ? (
                      <div className="relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
                        <div className="absolute inset-2 rounded-full bg-brand/10 transition-transform duration-500 group-hover:scale-110" />
                        <img
                          src={step.image}
                          alt={step.title}
                          className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-brand/10 transition-transform duration-500 group-hover:scale-105">
                        {/* Subtle pulsing ring */}
                        <span className="absolute inset-2 rounded-full border border-brand/25 transition-all duration-500 group-hover:scale-110 group-hover:border-brand/50" />
                        <div className="flex flex-col items-center justify-center">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-brand/70">
                            Step
                          </span>
                          <span className="text-2xl font-extrabold leading-none text-brand">
                            0{index + 1}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Right Title & Description */}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-brand sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-base-content/75">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Curved SVG Connector Line to Next Card (Desktop) */}
                {!isLast && !isEven && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 120"
                    fill="none"
                    className="pointer-events-none absolute top-1/2 left-[58%] z-0 hidden h-[135px] w-[19%] overflow-visible md:block"
                  >
                    {/* Base muted track */}
                    <path
                      d="M 0 12 H 135 Q 170 12 170 47 V 120"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="text-brand/15"
                    />
                    {/* Animated traveling blue highlight */}
                    <path
                      d="M 0 12 H 135 Q 170 12 170 47 V 120"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      className={`text-brand ${inView ? "animate-connector-flow" : ""}`}
                    />
                  </svg>
                )}

                {!isLast && isEven && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 120"
                    fill="none"
                    className="pointer-events-none absolute top-1/2 right-[58%] z-0 hidden h-[135px] w-[19%] overflow-visible md:block"
                  >
                    {/* Base muted track */}
                    <path
                      d="M 220 12 H 85 Q 50 12 50 47 V 120"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="text-brand/15"
                    />
                    {/* Animated traveling blue highlight */}
                    <path
                      d="M 220 12 H 85 Q 50 12 50 47 V 120"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      className={`text-brand ${inView ? "animate-connector-flow" : ""}`}
                    />
                  </svg>
                )}

                {/* Vertical Animated Connector Line (Mobile) */}
                {!isLast && (
                  <div className="mx-auto my-1 h-8 w-[3px] overflow-hidden rounded-full bg-brand/15 md:hidden">
                    <div className="h-1/2 w-full animate-bounce rounded-full bg-brand" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
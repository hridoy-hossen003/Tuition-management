import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Users,
} from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { getJobLocations, getStats } from "../../services/home.service";

interface Props {
  autoPlay?: boolean;
  intervalMs?: number;
}

const formatNumber = (value?: number) =>
  value === undefined
    ? "-"
    : new Intl.NumberFormat("en", { notation: "compact" }).format(value);

const StatsAndLiveJobs = ({ autoPlay = true, intervalMs = 3000 }: Props) => {
  const navigate = useNavigate();
  const { data: stats } = useApi(getStats);
  const { data: locations } = useApi(getJobLocations);

  const [startIndex, setStartIndex] = useState(0);
  const [screenCount, setScreenCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  const items = [
    { id: "tutors", icon: GraduationCap, value: stats?.totalTutors, label: "Active Tutors" },
    { id: "jobs", icon: BriefcaseBusiness, value: stats?.activeJobs, label: "Live Tuition Jobs" },
    { id: "guardians", icon: Users, value: stats?.totalGuardians, label: "Happy Guardians" },
    { id: "applications", icon: FileText, value: stats?.totalApplications, label: "Applications" },
  ];

  // স্ক্রিনের মাপ অনুযায়ী একসাথে কয়টি শহর দেখাব
  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setScreenCount(width < 640 ? 1 : width < 900 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const cities = locations ?? [];
  const total = cities.length;
  const visibleCount = Math.min(screenCount, total);
  const canSlide = total > visibleCount;

  const next = useCallback(() => setStartIndex((prev) => (prev + 1) % total), [total]);
  const prev = useCallback(
    () => setStartIndex((current) => (current - 1 + total) % total),
    [total],
  );

  useEffect(() => {
    if (!autoPlay || isPaused || !canSlide) return;
    const timer = setInterval(next, intervalMs);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, canSlide, intervalMs, next]);

  const visibleCities = Array.from({ length: visibleCount }, (_, offset) => {
    return cities[(startIndex + offset) % total];
  });

  const handleCityClick = (location: string) => {
    navigate(`/jobs?searchTerm=${encodeURIComponent(location)}`);
  };

  return (
    <section className="relative w-full py-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col">
        <div className="h-1/2 w-full bg-base-100" />
        <div className="h-1/2 w-full bg-base-200" />
      </div>

      <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="rounded-xl bg-brand px-6 py-7 text-white shadow-[0_14px_30px_rgba(5,117,195,0.28)] sm:px-12 sm:py-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {items.map(({ id, icon: Icon, value, label }) => (
              <div key={id} className="flex items-center justify-start gap-4 sm:justify-center">
                <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white/15">
                  <Icon size={26} />
                </div>
                <div className="text-left">
                  <div className="text-[28px] font-bold leading-none tracking-tight sm:text-[31px]">
                    {formatNumber(value)}
                  </div>
                  <div className="mt-1.5 text-[13px] text-white/90">{label}</div>
                </div>
              </div>
            ))}
          </div>

          {total > 0 && (
            <div
              className="mt-7 flex flex-col items-center gap-4 md:flex-row md:justify-between md:gap-5"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <span className="shrink-0 text-[15px] font-semibold tracking-wide">
                Live Tuition Jobs
              </span>

              <div className="flex w-full flex-1 items-center gap-3 sm:gap-4">
                {canSlide && (
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous locations"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/60 transition hover:bg-white hover:text-brand active:scale-95"
                  >
                    <ChevronLeft size={16} />
                  </button>
                )}

                <div
                  className="grid flex-1 gap-3.5"
                  style={{ gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))` }}
                >
                  {visibleCities.map((item) => (
                    <button
                      key={item.location}
                      type="button"
                      onClick={() => handleCityClick(item.location)}
                      className="w-full truncate rounded-md border border-white/55 px-4 py-2 text-center text-[13.5px] font-medium transition hover:border-white hover:bg-white/15 active:scale-[0.99]"
                    >
                      {item.location}({item.count})
                    </button>
                  ))}
                </div>

                {canSlide && (
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next locations"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/60 transition hover:bg-white hover:text-brand active:scale-95"
                  >
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StatsAndLiveJobs;
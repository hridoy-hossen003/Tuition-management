import { Quote } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { getTestimonials } from "../../services/home.service";


interface Props {
  title: string;
  type: "GUARDIAN" | "TUTOR";
}

const Testimonials = ({ title, type }: Props) => {
  const { data, loading } = useApi(() => getTestimonials(type));

  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-8 text-center text-2xl font-bold">{title}</h2>

        {loading && <p className="text-center text-base-content/60">Loading...</p>}
        {!loading && !data?.length && (
          <p className="text-center text-base-content/60">No testimonials yet.</p>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {data?.map((item) => (
            <div key={item.id} className="rounded-xl border border-base-300 bg-base-100 p-6">
              <Quote className="mb-3 text-brand" />
              <p className="text-sm leading-relaxed text-base-content/80">{item.message}</p>
              <p className="mt-4 font-semibold">{item.name}</p>
              <p className="text-xs text-base-content/60">{item.area}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

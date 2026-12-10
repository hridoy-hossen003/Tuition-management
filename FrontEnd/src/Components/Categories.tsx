import { GraduationCap } from "lucide-react";
import { useApi } from "../hooks/useApi";
import { getCategories } from "../services/home.service";


const Categories = () => {
  const { data, loading } = useApi(getCategories);

  return (
    <section className="bg-base-200 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-8 text-center text-2xl font-bold">Serving Categories</h2>

        {loading && <p className="text-center text-base-content/60">Loading...</p>}
        {!loading && !data?.length && (
          <p className="text-center text-base-content/60">No categories found.</p>
        )}

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {data?.map((category) => (
            <div key={category.id} className="overflow-hidden rounded-xl bg-base-100 shadow-sm">
              {category.image ? (
                <img src={category.image} alt={category.name} className="h-32 w-full object-cover" />
              ) : (
                <div className="flex h-32 items-center justify-center bg-brand/10">
                  <GraduationCap size={48} className="text-brand" />
                </div>
              )}
              <p className="p-3 text-center font-medium">{category.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
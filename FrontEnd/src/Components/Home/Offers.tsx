import { Tag } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { getOffers } from "../../services/home.service";


const Offers = () => {
  const { data, loading } = useApi(getOffers);

  return (
    <section className="bg-base-200 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-8 text-center text-2xl font-bold">Exclusively Yours</h2>

        {loading && <p className="text-center text-base-content/60">Loading...</p>}
        {!loading && !data?.length && (
          <p className="text-center text-base-content/60">No offers right now.</p>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {data?.map((offer) => (
            <div key={offer.id} className="flex items-center gap-4 rounded-xl bg-base-100 p-5 shadow-sm">
              {offer.image ? (
                <img src={offer.image} alt={offer.partnerName} className="h-16 w-16 rounded-lg object-cover" />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-brand/10">
                  <Tag className="text-brand" />
                </div>
              )}
              <div>
                <p className="text-lg font-bold text-brand">{offer.discount}</p>
                <p className="text-sm text-base-content/70">@{offer.partnerName}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;

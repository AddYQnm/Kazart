import { Workshop } from "@/types/workshop";
import WorkshopPoster from "./WorkshopPoster";

export default function WorkshopGrid({ items }: { items: Workshop[] }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-white">Prochains ateliers</h2>
          <p className="mt-1 text-white/70">
            Des ateliers créatifs à Rouen, à vivre seul(e) ou entre ami(e)s.
          </p>
        </div>

        <a
          href="/ateliers"
          className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 md:inline-flex"
        >
          Voir tout
        </a>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((w) => (
          <WorkshopPoster key={w.id} w={w} />
        ))}
      </div>
    </section>
  );
}

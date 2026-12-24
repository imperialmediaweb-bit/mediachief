import type { Metadata } from "next";
import Link from "next/link";
import { NEWSPAPERS, TOTAL_NEWSPAPERS } from "@/data/newspapers";
import { STATES, stateSlug } from "@/data/states";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Press Release Distribution by State — ${SITE.name}`,
  description: `Press release distribution in all ${TOTAL_NEWSPAPERS} US states we cover. $49 for one state, $149 for the whole network. Pick your state to see its newspaper, its cities and the price.`,
  alternates: { canonical: "/press-release" },
};

/**
 * The way into the state pages, for a reader and for a crawler.
 *
 * Forty-nine pages nothing links to are forty-nine pages nobody finds. This
 * is the one page that links to all of them, grouped the way somebody
 * actually looks for a state.
 */
export default function PressReleaseIndex() {
  const byRegion = ["Northeast", "Midwest", "South", "West"].map((region) => ({
    region,
    papers: NEWSPAPERS.filter((n) => n.region === region && n.state && STATES[n.state]).sort((a, b) =>
      a.state!.localeCompare(b.state!)
    ),
  }));

  return (
    <>
      <section className="bg-brand-navy text-white">
        <div className="container py-16">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">
            Press release distribution by state
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/90">
            We publish your press release as a real article on a local news site in each of{" "}
            {TOTAL_NEWSPAPERS} US states — <strong>$49</strong> for one state,{" "}
            <strong>$149</strong> for all of them. Pick a state to see which newspaper covers it,
            which cities it reaches, and what you get.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container space-y-12">
          {byRegion.map(({ region, papers }) => (
            <div key={region}>
              <h2 className="font-serif text-xl font-bold text-brand-navy">
                {region} <span className="text-slate-400">· {papers.length}</span>
              </h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {papers.map((n) => (
                  <Link
                    key={n.name}
                    href={`/press-release/${stateSlug(n.state!)}`}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm transition hover:border-brand-red"
                  >
                    <span className="font-medium text-brand-navy">{n.state}</span>
                    <span className="text-xs text-slate-500">{n.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

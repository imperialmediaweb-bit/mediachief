import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { NEWSPAPERS, TOTAL_NEWSPAPERS } from "@/data/newspapers";
import { STATES, stateFromSlug, stateSlug } from "@/data/states";
import { SITE } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWSPAPERS.filter((n) => n.state && STATES[n.state]).map((n) => ({
    state: stateSlug(n.state!),
  }));
}

function dataFor(slug: string) {
  const state = stateFromSlug(slug);
  if (!state) return null;
  const info = STATES[state];
  const paper = NEWSPAPERS.find((n) => n.state === state);
  if (!info || !paper?.url) return null;
  return { state, info, paper, host: new URL(paper.url).hostname.replace(/^www\./, "") };
}

export function generateMetadata({ params }: { params: { state: string } }): Metadata {
  const d = dataFor(params.state);
  if (!d) return {};
  return {
    title: `Press Release Distribution in ${d.state} — $149 | ${SITE.name}`,
    description: `Publish your press release on ${d.paper.name}, a ${d.state} news site, for $149. Real article page, permanent link, full report. Covers ${d.info.cities.slice(0, 3).join(", ")} and the rest of the state.`,
    alternates: { canonical: `/press-release/${params.state}` },
    openGraph: {
      title: `Press Release Distribution in ${d.state}`,
      description: `Your press release published on ${d.paper.name} — $149 for the full ${TOTAL_NEWSPAPERS}-newspaper network, or $49 for ${d.state} alone.`,
      url: `${SITE.url}/press-release/${params.state}`,
    },
  };
}

/**
 * One page per state, built from facts true only of that state.
 *
 * Written to be quoted rather than skimmed: the first sentence answers the
 * question outright, every number is on the page rather than implied, and the
 * questions people actually ask are headings with short answers under them.
 * That is what a language model can lift and attribute; a page that buries
 * the answer in paragraph six gets summarized away.
 */
export default function StatePage({ params }: { params: { state: string } }) {
  const d = dataFor(params.state);
  if (!d) notFound();
  const { state, info, paper, host } = d;

  const faq = [
    {
      q: `How much does press release distribution cost in ${state}?`,
      a: `$49 to publish on ${paper.name} alone, $94 for ten newspapers in one region, and $149 across all ${TOTAL_NEWSPAPERS} newspapers in the network, one in every state we cover — which works out at about $3 per newspaper.`,
    },
    {
      q: `Which newspaper covers ${state}?`,
      a: `${paper.name}, at ${host}. It serves readers across ${state}, including ${info.cities.join(", ")}.`,
    },
    {
      q: `How long does it take?`,
      a: `Within one business day of receiving your article. If you want it faster, the whole network can be live inside an hour; if you want it slower, it can be spread over up to two weeks.`,
    },
    {
      q: `Is the article permanent?`,
      a: `Yes. Each article gets its own URL on ${host} and stays up. Nothing expires and nothing is taken down after a period.`,
    },
    {
      q: `Can I see the links before I pay?`,
      a: `You can see an example report at ${SITE.url}/sample-report. After publication you get a live report listing every newspaper and its link, downloadable as PDF and Excel.`,
    },
    {
      q: `Do I have to write the article myself?`,
      a: `No. Send your notes in any order and we write it, then you approve it before anything is published. It is included in the price.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Press Release Distribution in ${state}`,
        serviceType: "Press release distribution",
        provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
        areaServed: { "@type": "State", name: state },
        url: `${SITE.url}/press-release/${params.state}`,
        offers: [
          {
            "@type": "Offer",
            name: `${paper.name} only`,
            price: "49",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: `All ${TOTAL_NEWSPAPERS} newspapers`,
            price: "149",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Press release distribution", item: `${SITE.url}/our-network` },
          { "@type": "ListItem", position: 3, name: state, item: `${SITE.url}/press-release/${params.state}` },
        ],
      },
    ],
  };

  const others = NEWSPAPERS.filter((n) => n.state && n.state !== state && n.region === paper.region).slice(0, 6);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-brand-navy text-white">
        <div className="container py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
            {state} · {info.abbr}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
            Press release distribution in {state}
          </h1>
          {/* The answer, first, in one sentence — this is the part that gets quoted. */}
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/90">
            We publish your press release as a real article on <strong>{paper.name}</strong>, a{" "}
            {state} news site, for <strong>$49</strong> — or across all {TOTAL_NEWSPAPERS}{" "}
            newspapers in our network, one in every state we cover, for <strong>$149</strong>. You
            get the article&apos;s permanent URL and a report listing every link.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {/* The state travels with the click, so the order form opens on
                this newspaper instead of asking again for what the visitor
                already told us by being on this page. */}
            <Link
              href={`/order?package=local&states=${encodeURIComponent(state)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-6 py-3 font-semibold hover:bg-red-700"
            >
              Publish in {state} — $49 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/order?package=national"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-brand-navy hover:bg-white/90"
            >
              All {TOTAL_NEWSPAPERS} newspapers — $149
            </Link>
            <Link
              href="/sample-report"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 font-semibold hover:bg-white/10"
            >
              See an example report
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="h2">The newspaper that covers {state}</h2>
            <p className="lead mt-4">
              {paper.name} publishes at{" "}
              <a href={paper.url} target="_blank" rel="noopener" className="text-brand-red hover:underline">
                {host} <ExternalLink className="inline h-3.5 w-3.5" />
              </a>
              . Its readers are across {state} — {info.cities.join(", ")} and the smaller towns
              between them.
            </p>
            <p className="mt-4 text-slate-600">
              Your article is published there under its own URL, in the business section, marked as
              sponsored content. It is a real page on a real site, not a listing in a directory and
              not a feed entry that disappears after a week.
            </p>

            <h2 className="h2 mt-12">What it costs</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">What</th>
                    <th className="px-4 py-3 text-right">Price</th>
                    <th className="px-4 py-3 text-right">Per newspaper</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-3">
                      <Link
                        href={`/order?package=local&states=${encodeURIComponent(state)}`}
                        className="text-brand-red hover:underline"
                      >
                        {paper.name} only
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-brand-navy">$49</td>
                    <td className="px-4 py-3 text-right text-slate-500">$49</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-3">
                      <Link href="/order?package=regional" className="text-brand-red hover:underline">
                        10 newspapers, one region
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-brand-navy">$94</td>
                    <td className="px-4 py-3 text-right text-slate-500">$9.40</td>
                  </tr>
                  <tr className="border-t border-slate-100 bg-red-50/40">
                    <td className="px-4 py-3 font-medium">
                      <Link href="/order?package=national" className="text-brand-red hover:underline">
                        All {TOTAL_NEWSPAPERS} newspapers, one per state
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-brand-navy">$149</td>
                    <td className="px-4 py-3 text-right text-slate-500">$3.04</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              One-time. No subscription, no per-word charge, no fee for images.
            </p>

            <h2 className="h2 mt-12">How it works</h2>
            <ol className="mt-4 space-y-4">
              {[
                ["Send the article", "Paste your text, or send notes and we write it — included. You approve it before anything goes out."],
                ["Choose the reach", `${paper.name} alone, a region, or all ${TOTAL_NEWSPAPERS}.`],
                ["It goes live", `Within one business day. Your article gets its own URL on ${host}.`],
                ["You get the report", "A live page listing every newspaper and link, downloadable as PDF and Excel."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="block text-brand-navy">{title}</strong>
                    <span className="text-slate-600">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-serif text-lg font-bold text-brand-navy">
                {state} at a glance
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ["Newspaper", paper.name],
                  ["Website", host],
                  ["Region", paper.region],
                  ["Cities covered", info.cities.join(", ")],
                  ["Price, this state", "$49"],
                  ["Price, all states", "$149"],
                  ["Time to publish", "Within 1 business day"],
                  ["Link", "Permanent"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-slate-200 pb-2 last:border-0">
                    <dt className="shrink-0 text-slate-500">{k}</dt>
                    <dd className="text-right font-medium text-brand-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 p-6">
              <h3 className="font-serif text-lg font-bold text-brand-navy">Included</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {[
                  "A real article page with its own URL",
                  "Your photo on the placement",
                  "We write it if you prefer",
                  "Live report with every link",
                  "PDF and Excel report",
                ].map((x) => (
                  <li key={x} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container max-w-3xl">
          <h2 className="h2">Questions about publishing in {state}</h2>
          <div className="mt-8 space-y-6">
            {faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-brand-navy">{f.q}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <h2 className="h2">Other states in the {paper.region}</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {others.map((n) => (
              <Link
                key={n.name}
                href={`/press-release/${stateSlug(n.state!)}`}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-brand-navy hover:border-brand-red hover:text-brand-red"
              >
                {n.state}
              </Link>
            ))}
            <Link
              href="/our-network"
              className="rounded-lg bg-brand-navy px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              All {TOTAL_NEWSPAPERS} newspapers →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-brand-navy text-white">
        <div className="container py-14 text-center">
          <h2 className="font-serif text-2xl font-bold">
            Publish in {state} today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            $49 for {paper.name}, or $149 for all {TOTAL_NEWSPAPERS} newspapers. You get the links
            either way.
          </p>
          <Link
            href={`/order?package=local&states=${encodeURIComponent(state)}`}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-red px-8 py-3 font-semibold hover:bg-red-700"
          >
            Publish in {state} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

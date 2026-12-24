import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { TOTAL_NEWSPAPERS } from "@/data/newspapers";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Media Chief vs a Press Release Wire — What You Actually Get",
  description: `What $149 buys here against what a wire service gives you: where the article lives, what URL it gets, how long it stays, and what you can check afterwards. Honest about where a wire is the better buy.`,
  alternates: { canonical: "/vs-wire-services" },
};

/**
 * The comparison, built only from what we can prove about ourselves.
 *
 * It names no competitor's price and makes no claim about how anyone else
 * publishes, because a claim about another company you cannot evidence is a
 * legal problem before it is a credibility one. Every row here is a fact
 * about this service that a reader can check in ten seconds, and the page
 * says plainly where a wire is the better buy — which is the part that makes
 * the rest believable.
 */
export default function VsWirePage() {
  const faq = [
    {
      q: "Is Media Chief a wire service?",
      a: `No. A wire distributes your release into newsrooms and syndication networks. We publish your article directly on ${TOTAL_NEWSPAPERS} US local news sites we operate, one in every state we cover, and give you every URL.`,
    },
    {
      q: "Are the links dofollow?",
      a: "No, and you should not want them to be. Every link in a paid placement is marked rel=\"sponsored nofollow\", which is what Google requires. Anyone selling you dofollow links on news sites is selling you a penalty risk, not an SEO benefit.",
    },
    {
      q: "Then what is the point of the links?",
      a: "Visibility, not link juice. Forty-nine indexed pages that name you, your product and your site. People searching your name find you. Language models that answer questions about your field have forty-nine more pages mentioning you. And you have a list of real URLs to show anyone who asks.",
    },
    {
      q: "When should I use a wire instead?",
      a: "When your news could genuinely interest a national newsroom — funding, an acquisition, a result people are waiting for. A wire buys you the chance a journalist picks it up. We cannot sell you that chance and we do not pretend to.",
    },
    {
      q: "Do the articles say they are sponsored?",
      a: "Yes, every one. A single line at the top says the content is sponsored and was not produced by the newsroom. US disclosure rules require it, and a service that offers to hide it is offering you its problem.",
    },
  ];

  const rows: [string, string, boolean][] = [
    ["Where the article lives", `A real article page on one of our ${TOTAL_NEWSPAPERS} news sites`, true],
    ["Its address", "Its own permanent URL on that newspaper's domain", true],
    ["How long it stays", "Permanently. Nothing expires, nothing is removed later", true],
    ["What you get back", "A live report with every URL, plus PDF and Excel", true],
    ["Can you verify it", "Yes — open all 49 links yourself, one by one", true],
    ["Written for each outlet", "A distinct version per newspaper, or your exact words — your choice", true],
    ["Your photo", "On every placement", true],
    ["Price", `$49 for one state, $94 for ten, $149 for all ${TOTAL_NEWSPAPERS}. One time`, true],
    ["Speed", "Within one business day, or across up to two weeks if you prefer", true],
    ["Link type", 'rel="sponsored nofollow", as Google requires for paid placement', true],
    ["Sponsored disclosure", "On every article. Not optional", true],
    ["Journalist pickup", "Not something we sell, and not something anyone can promise", false],
    ["Guaranteed traffic", "No. Nobody can honestly guarantee this", false],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
          { "@type": "ListItem", position: 2, name: "Compared to a wire service", item: `${SITE.url}/vs-wire-services` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-brand-navy text-white">
        <div className="container py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
            An honest comparison
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
            Media Chief, compared to a press release wire
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/90">
            A wire service distributes your release into newsrooms and hopes somebody writes about
            it. We publish your article on {TOTAL_NEWSPAPERS} US local news sites for{" "}
            <strong>$149</strong> and hand you every URL. Those are different products, and this
            page says plainly which one is the better buy for you.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="h2">What $149 gets you here</h2>
          <p className="mt-3 text-slate-600">
            Every line below is something you can check yourself within a minute of your article
            going live. We have not put a competitor&apos;s prices or practices in this table —
            those change, and we are not going to make claims about somebody else&apos;s business
            that we cannot evidence.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <tbody>
                {rows.map(([label, value, yes]) => (
                  <tr key={label} className="border-b border-slate-100 last:border-0">
                    <td className="w-48 px-4 py-4 align-top font-medium text-brand-navy">{label}</td>
                    <td className="px-4 py-4 align-top text-slate-600">{value}</td>
                    <td className="w-12 px-4 py-4 align-top">
                      {yes ? (
                        <Check className="h-5 w-5 text-green-600" />
                      ) : (
                        <Minus className="h-5 w-5 text-slate-300" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="font-serif text-xl font-bold text-brand-navy">
              Use a wire service when…
            </h2>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>Your news could genuinely interest a national newsroom — funding, an acquisition, a result people are waiting for.</li>
              <li>You need the chance that a journalist picks it up and writes their own piece. That chance is real, and it is worth paying for.</li>
              <li>An investor, a regulator or a partner expects to see the announcement on a recognised wire.</li>
            </ul>
            <p className="mt-5 text-sm text-slate-500">
              We cannot sell you any of that, and we do not pretend to.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-red/30 bg-white p-8">
            <h2 className="font-serif text-xl font-bold text-brand-navy">Use us when…</h2>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>You have a story worth telling that is not national news — a book, a local business, a milestone, a service, a founder worth knowing about.</li>
              <li>You want pages that exist, with addresses you can send to anyone, rather than a distribution report.</li>
              <li>You want to be findable: by people searching your name, and by the models that answer questions about your field.</li>
              <li>You want to know the price before you start, and have it be the same next month.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl">
          <h2 className="h2">About the links, since everybody asks</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Every link in every article we publish is marked{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">rel=&quot;sponsored nofollow&quot;</code>.
            That is not a limitation we are apologising for — it is what Google requires of paid
            placement, and it is the line between selling advertising and selling ranking credit.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            If a service offers you dofollow links on news sites for money, it is offering you a
            penalty with a delay on it. The sites that sell them eventually lose their own
            visibility, and the pages you paid for go down with them.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            What you are buying is different and, right now, more useful: {TOTAL_NEWSPAPERS}{" "}
            indexed pages that name you, your product and your website. Somebody searching your
            name finds them. So does a language model answering a question about your field —
            which is how a growing share of people now find anyone at all.
          </p>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container max-w-3xl">
          <h2 className="h2">Questions</h2>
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

      <section className="bg-brand-navy text-white">
        <div className="container py-14 text-center">
          <h2 className="font-serif text-2xl font-bold">See it before you decide</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            The report is the whole product. Open an example and judge it yourself.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/sample-report"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 font-semibold hover:bg-white/10"
            >
              See an example report
            </Link>
            <Link
              href="/order?package=national"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-6 py-3 font-semibold hover:bg-red-700"
            >
              Publish on all {TOTAL_NEWSPAPERS} — $149 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

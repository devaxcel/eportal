import { PageHero } from "@/components/Section";

export type LegalSection = { heading: string; body: string[] };

/** Plain text page for the privacy policy and terms. The text is in English for every language. */
export function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} sub={intro} />
      <article dir="ltr" lang="en" className="container-x max-w-3xl space-y-10 py-16">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-extrabold tracking-tight">{s.heading}</h2>
            <div className="mt-3 space-y-3 text-ink-soft">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </>
  );
}

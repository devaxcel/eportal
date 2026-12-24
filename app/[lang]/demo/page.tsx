import { notFound } from "next/navigation";
import { Clock, ShieldCheck, Sparkles } from "lucide-react";
import { DemoTabs } from "@/components/DemoTabs";
import { CtaBand, FaqList, PageHero, SectionHead } from "@/components/Section";
import { Reveal } from "@/components/motion";
import { AdminDashboardMock, BrowserFrame } from "@/components/visuals";
import { hubFaqs } from "@/lib/content";
import { getBookingSettings } from "@/lib/booking-server";
import { isLang, T, Tm } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return pageMetadata(lang, "/demo", Tm(lang, "Request a Demo", "ڈیمو حاصل کریں"), Tm(lang, "Request a free 30 minute ePortal demo. See the platform that fits your school or business and get a clear plan and price.", "ای پورٹل کے مفت 30 منٹ ڈیمو کی درخواست کریں۔ اپنے اسکول یا کاروبار کے لیے موزوں پلیٹ فارم، واضح منصوبہ اور قیمت دیکھیں۔"));
}

export default async function DemoPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const booking = await getBookingSettings();

  const perks = [
    { icon: Clock, t: T(lang, "30 minutes, no commitment", "30 منٹ، کوئی پابندی نہیں") },
    { icon: Sparkles, t: T(lang, "Shown with your own workflow", "آپ کے اپنے طریقہ کار کے ساتھ") },
    { icon: ShieldCheck, t: T(lang, "A clear price, no surprises", "واضح قیمت، کوئی حیرت نہیں") },
  ];
  const expect = [
    [T(lang, "We learn about your need", "ہم آپ کی ضرورت سمجھتے ہیں"), T(lang, "What you do today and what takes the most time.", "آپ آج کیا کرتے ہیں اور سب سے زیادہ وقت کس میں لگتا ہے۔")],
    [T(lang, "Live walkthrough", "لائیو دورہ"), T(lang, "We show the platform that fits you, step by step.", "ہم آپ کے مطابق پلیٹ فارم مرحلہ وار دکھاتے ہیں۔")],
    [T(lang, "A clear plan and price", "واضح منصوبہ اور قیمت"), T(lang, "You get a setup timeline and a quote you can share with your team.", "آپ کو سیٹ اپ کا وقت اور ایسا تخمینہ ملتا ہے جو ٹیم کو دکھا سکیں۔")],
  ];

  return (
    <>
      <PageHero
        eyebrow={T(lang, "Demo", "ڈیمو")}
        title={T(lang, "Request a demo", "ڈیمو کی درخواست کریں")}
        sub={T(lang, "Tell us what you need and we will contact you within one working day.", "اپنی ضرورت بتائیں، ہم ایک کاروباری دن میں رابطہ کریں گے۔")}
      />

      <section className="container-x grid gap-12 py-20 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <ul className="space-y-4">
            {perks.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <li className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-100 text-brand-700"><p.icon size={20} /></span>
                  <span className="font-semibold">{p.t}</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <div className="mt-10 hidden lg:block">
              <BrowserFrame><AdminDashboardMock lang={lang} /></BrowserFrame>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-3"><DemoTabs lang={lang} bookingEnabled={booking.enabled} /></Reveal>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x">
          <SectionHead eyebrow={T(lang, "What to expect", "کیا توقع رکھیں")} title={T(lang, "A demo that respects your time", "ایسا ڈیمو جو آپ کے وقت کا احترام کرے")} />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {expect.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1}>
                <li className="h-full rounded-2xl bg-white p-7 shadow-sm">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 font-extrabold text-white" dir="ltr">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-ink-soft">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHead eyebrow={T(lang, "FAQ", "اکثر پوچھے گئے سوالات")} title={T(lang, "Before you book", "بک کرنے سے پہلے")} />
        <div className="mt-10"><FaqList items={hubFaqs} lang={lang} /></div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}

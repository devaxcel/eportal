import { LegalPage } from "@/components/LegalPage";
import { Tm } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return pageMetadata(lang, "/privacy", Tm(lang, "Privacy Policy", "رازداری کی پالیسی"), "What ePortal collects when you use eportal.pk, why, who processes it and how to have it corrected or deleted.");
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="24 December 2026"
      intro="What this website collects, why, and what you can ask us to do with it."
      sections={[
        { heading: "Who we are", body: [`ePortal (eportal.pk) is developed by AXCEL in Lahore, Pakistan. Contact us at ${site.email} or ${site.phone}.`, "This policy covers this website. Each ePortal product that you sign up for may have its own terms."] },
        { heading: "What you send us", body: ["When you use the contact or demo form we store what you type: your name, and where given your organisation, phone number, email address, number of students, the solution you are interested in and your message. We also store the language and page you used.", "When you book a demo we also store the date and time you chose and your time zone."] },
        { heading: "What is recorded automatically", body: ["We count page views ourselves, without advertising cookies: the page, language, country, device type, the site that referred you and an anonymous visitor code that changes every day. If your browser sends Do Not Track, your visit is not counted.", "To stop abuse of our forms we store a scrambled (hashed) form of your network address. We do not store the address itself."] },
        { heading: "Cookies and browser storage", body: ["A cookie named lang remembers the language you choose, for up to one year. Your browser's session storage is used so that reloading a page is not counted twice.", "Our forms are protected by Google reCAPTCHA, which may set its own cookies and collect device information. Google's Privacy Policy and Terms of Service apply to it."] },
        { heading: "Why we use it", body: ["To reply to you, arrange demos, prepare quotes, protect the site from spam and understand which pages are useful. We do not sell your information."] },
        { heading: "Who processes it for us", body: ["Vercel (website hosting), Supabase (database), Resend (email notifications) and Google (reCAPTCHA). They may process data outside Pakistan."] },
        { heading: "How long we keep it", body: ["We keep enquiries and bookings for as long as we need them to handle your request and keep business records. You can ask us to delete them sooner."] },
        { heading: "Your choices", body: [`You can ask us for a copy of your information, or to correct or delete it, by writing to ${site.email}.`] },
        { heading: "Changes", body: ["If this policy changes, we will publish the new version on this page with a new date."] },
      ]}
    />
  );
}

import { LegalPage } from "@/components/LegalPage";
import { Tm } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return pageMetadata(lang, "/terms", Tm(lang, "Terms of Use", "استعمال کی شرائط"), "The terms for using the eportal.pk website and asking ePortal for a demo or a quote.");
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="24 December 2026"
      intro="The rules for using this website."
      sections={[
        { heading: "About these terms", body: ["ePortal (eportal.pk) is developed by AXCEL in Lahore, Pakistan. By using this website you agree to these terms."] },
        { heading: "Information on this site", body: ["We describe our platforms and services as accurately as we can, but features can change. Screens and figures shown as examples are sample data."] },
        { heading: "Demos, quotes and services", body: ["Sending a form or booking a demo does not create a contract or oblige you to buy anything. Price, scope, delivery, support and data handling for a product or project are set out in a written quote or agreement, which takes priority over this website."] },
        { heading: "Acceptable use", body: ["Do not send spam through our forms, try to get into areas you are not allowed to use, or disrupt the website."] },
        { heading: "Ownership", body: ["The text, design and logos on this website belong to AXCEL or their owners. Please ask before copying them."] },
        { heading: "Other websites", body: ["Some links go to other websites, including our product sites. Their own terms and policies apply there."] },
        { heading: "Liability", body: ["The website is provided as it is. As far as the law allows, we are not liable for loss caused by relying on it or by it being unavailable."] },
        { heading: "Law and contact", body: [`These terms are governed by the laws of Pakistan. Questions: ${site.email} or ${site.phone}.`] },
      ]}
    />
  );
}

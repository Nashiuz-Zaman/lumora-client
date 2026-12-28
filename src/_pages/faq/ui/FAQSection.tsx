import { faqData } from "../model/faqData";
import { FAQList } from "./FAQList";
import { SectionHeader } from "./SectionHeader";

export const FAQSection = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer.map((part) => (part.type === "text" ? part.text : part.label)).join(" "),
      },
    })),
  };

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SectionHeader
        title="Frequently Asked Questions"
        subtitle="Find quick answers about orders, payments, and more."
      />
      <FAQList faqs={faqData} />
    </section>
  );
};

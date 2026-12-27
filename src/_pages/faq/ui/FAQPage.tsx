import { FAQSection } from "./FAQSection";

export const FAQPage = () => {
  return (
    <main className="min-h-[80vh] bg-zinc-50 py-20">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="sr-only">Frequently Asked Questions</h1>
        <FAQSection />
      </div>
    </main>
  );
};

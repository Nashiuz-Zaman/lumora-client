import { FAQSection } from "./FAQSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Lumora",
  description: "Find quick answers to common questions about Lumora orders, payments, and services.",
};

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

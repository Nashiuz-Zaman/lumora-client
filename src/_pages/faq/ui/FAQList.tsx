import { FAQItem } from "./FAQItem";
import type { IFAQ } from "../model/types";

interface IFAQListProps {
  faqs: IFAQ[];
}

export const FAQList = ({ faqs }: IFAQListProps) => {
  return (
    <div className="mt-8 divide-y divide-zinc-200 rounded-2xl bg-white shadow-sm">
      {faqs.map((item) => (
        <FAQItem key={item.question} faq={item} />
      ))}
    </div>
  );
};

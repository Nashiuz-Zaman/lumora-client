export type TFAQAnswerPart =
  | { type: "text"; text: string }
  | { type: "link"; href: string; label: string };

export interface IFAQ {
  question: string;
  answer: readonly TFAQAnswerPart[];
}

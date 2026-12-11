import type { IFAQ } from "./types";

export const faqData = [
  {
    question: "What is Lumora Mart?",
    answer: [
      {
        type: "text",
        text: "Lumora Mart is your trusted destination for modern, high-quality products delivered with care. We specialize in lifestyle and tech essentials designed for everyday convenience.",
      },
    ],
  },
  {
    question: "How can I track my order?",
    answer: [
      {
        type: "text",
        text: "Once your order ships, you’ll receive a confirmation email with a tracking link. You can also ",
      },
      { type: "link", href: "/track-order", label: "track your order" },
      { type: "text", text: " anytime from the Track Order page." },
    ],
  },
  {
    question: "What payment methods are accepted?",
    answer: [
      {
        type: "text",
        text: "We accept major credit/debit cards, mobile payments, and select digital wallets for a seamless checkout experience.",
      },
    ],
  },
  {
    question: "Can I return a product?",
    answer: [
      {
        type: "text",
        text: "Yes. You can request a return within 15 days of delivery if your product meets our return policy criteria. Visit the ",
      },
      { type: "link", href: "/returns", label: "Returns" },
      { type: "text", text: " page for more details." },
    ],
  },
  {
    question: "Do you offer international shipping?",
    answer: [
      {
        type: "text",
        text: "Currently, Lumora Mart ships only within select regions. We’re working on expanding international shipping soon.",
      },
    ],
  },
  {
    question: "How long does delivery take?",
    answer: [
      {
        type: "text",
        text: "Orders are usually delivered within 3–5 business days for standard shipping. Delivery times may vary based on your location and courier service.",
      },
    ],
  },
  {
    question: "Do Lumora Mart products come with a warranty?",
    answer: [
      {
        type: "text",
        text: "Warranty coverage is available only if the product’s manufacturer provides it. You can find warranty details, if applicable, on individual product pages.",
      },
    ],
  },
  {
    question: "Do I need an account to place an order?",
    answer: [{ type: "text", text: "No, you can place an order as a guest." }],
  },
  {
    question: "Can I use multiple coupons in one order?",
    answer: [
      {
        type: "text",
        text: "Only one discount or coupon code can be applied per order.",
      },
    ],
  },
  {
    question: "Does Lumora Mart offer gift cards?",
    answer: [
      {
        type: "text",
        text: "No, currently we're not offering gift cards but we're planning to introduce them in the near future.",
      },
    ],
  },
  {
    question: "What should I do if I receive a damaged or wrong item?",
    answer: [
      {
        type: "text",
        text: "If you receive a damaged or incorrect product, please submit a return request through the ",
      },
      { type: "link", href: "/returns", label: "Returns" },
      {
        type: "text",
        text: " page within 15 days of delivery. Our team will review your request and arrange a replacement or refund as quickly as possible.",
      },
    ],
  },
] satisfies readonly IFAQ[];

// Return reasons (frozen)
export const ReturnReasons = Object.freeze([
  "Wrong item delivered",
  "Missing items or accessories",
  "Item damaged/defective",
  "Product not as described",
  "Other",
] as const);

// Type for return reasons
export type TReturnReason = (typeof ReturnReasons)[number];

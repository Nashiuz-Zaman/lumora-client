export interface IComparison {
  type: "increase" | "decrease" | "no change";
  change: number;
}

export interface IPaymentComparison {
  current: number;
  comparison: IComparison;
}

export interface IGetPaymentStatsReturn {
  paidPayments: IPaymentComparison;
  refundedPayments: IPaymentComparison;
  comparisonText?: string;
}

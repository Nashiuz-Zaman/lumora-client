import { OrderStatus } from "@/entities/order";

export interface IOrderProgressStep {
  id: number;
  title: string;
  icon: string;
}

export const orderProgressSteps = [
  {
    id: OrderStatus.Pending,
    title: "Pending",
    icon: "material-symbols:hourglass-empty",
  },
  {
    id: OrderStatus.Confirmed,
    title: "Confirmed",
    icon: "mdi:check-circle-outline",
  },
  {
    id: OrderStatus.Shipped,
    title: "Shipped",
    icon: "mdi:truck-fast-outline",
  },
  {
    id: OrderStatus.Delivered,
    title: "Delivered",
    icon: "mdi:package-variant-closed-check",
  },
] satisfies readonly IOrderProgressStep[];

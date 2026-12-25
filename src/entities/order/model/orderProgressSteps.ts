export interface IOrderProgressStep {
  id: number;
  title: string;
  icon: string;
}

export const orderProgressSteps: readonly IOrderProgressStep[] = [
  { id: 0, title: "Pending", icon: "solar:clock-circle-bold" },
  { id: 1, title: "Processing", icon: "fluent:box-24-filled" },
  { id: 2, title: "Shipped", icon: "carbon:delivery-truck" },
  { id: 3, title: "Delivered", icon: "fluent:checkmark-circle-24-filled" },
];

export const getStatusLabel = (
  status: number,
  statusObj: Record<string, number>,
): string =>
  Object.entries(statusObj).find(([, value]) => value === status)?.[0] ??
  "Unknown";

export const cleanStatusParam = (
  statusParam: unknown,
  allowedParams?: number[],
): number | "all" => {
  if (typeof statusParam === "boolean") return "all";

  if (typeof statusParam === "number") {
    return allowedParams?.includes(statusParam) ? statusParam : "all";
  }

  if (typeof statusParam === "string") {
    const trimmed = statusParam.trim();
    if (trimmed === "") return "all";

    const num = Number(trimmed);

    return Number.isFinite(num) && allowedParams?.includes(num) ? num : "all";
  }

  return "all";
};

import { useMemo } from "react";
import { calculateCartTotal, calculateCartCount } from "../cart/utils";

export const useCartSummary = (items) => {
  const total = useMemo(() => calculateCartTotal(items), [items]);
  const count = useMemo(() => calculateCartCount(items), [items]);

  return { total, count };
};
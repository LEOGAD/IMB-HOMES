/**
 * utils.ts
 * Utility functions for IMB HOMES
 */

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getWhatsAppLink = (message: string) => {
  const phone = "2348000000000"; // Replace with real number if needed
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

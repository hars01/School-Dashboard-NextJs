// const greet = (name: string): string => {
//     return `Hello, ${name}!`;
// };

// console.log(greet("TypeScript"));

import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
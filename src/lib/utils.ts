import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ScheduleItem } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const calculateWorkload = (schedule: ScheduleItem[]) => {
  let score = 0;
  schedule.forEach(item => {
    if (item.type === 'Class') {
      score += item.duration * 10;
    } else if (item.type === 'Lab') {
      if (item.duration === 2) {
        score += 25;
      } else if (item.duration === 3) {
        score += 35;
      }
    }
  });

  let category: 'Loose' | 'Moderate' | 'Hectic' = 'Loose';
  if (score > 70) {
    category = 'Hectic';
  } else if (score >= 50) {
    category = 'Moderate';
  }

  return { score, category };
};

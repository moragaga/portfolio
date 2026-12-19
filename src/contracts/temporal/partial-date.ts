import { z } from 'zod';

const daysByMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export const PartialDateSchema = z.string().refine((value) => {
  if (!/^[0-9]{4}(?:-[0-9]{2}(?:-[0-9]{2})?)?(?![\s\S])/.test(value)) {
    return false;
  }

  const year = Number(value.slice(0, 4));

  if (year === 0 || value.length === 4) {
    return year !== 0;
  }

  const month = Number(value.slice(5, 7));
  const daysInMonth = daysByMonth[month - 1];

  if (daysInMonth === undefined || value.length === 7) {
    return daysInMonth !== undefined;
  }

  const day = Number(value.slice(8, 10));
  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const lastDay = month === 2 && isLeapYear ? 29 : daysInMonth;

  return day >= 1 && day <= lastDay;
}, 'Expected a valid Gregorian date in YYYY, YYYY-MM, or YYYY-MM-DD format.');

export type PartialDate = z.infer<typeof PartialDateSchema>;

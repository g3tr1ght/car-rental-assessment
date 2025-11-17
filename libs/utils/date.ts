import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

export const getCurrentDateTime = (): Dayjs => dayjs();

/** Returns ISO 8601 string representation of the date argument if the date is valid, and returns `1970-01-01T00:00:00.000Z` otherwise. */
export const ensureISOString = (date: unknown): string => {
  try {
    // @ts-expect-error Handle errors in the catch block
    const result = dayjs(date).toISOString();

    return result;
  } catch (error) {
    return dayjs(0).toISOString();
  }
};

import dayjs from 'dayjs';

/** Current Date/Time rounded to the next 5-minute interval in ISO 8601 string format */
export const MIN_DATE_TIME = dayjs()
  .add(5 - (dayjs().minute() % 5), 'minute')
  .toISOString();

export const DEFAULT_START_DATE_TIME = dayjs(MIN_DATE_TIME).add(30, 'minute').toISOString();
export const DEFAULT_END_DATE_TIME = dayjs(MIN_DATE_TIME).add(1, 'day').toISOString();

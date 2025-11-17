import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

import { getCurrentDateTime } from '@/libs/utils/date';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const parseStartEndDateTime = (
  startDateTimeParam: unknown,
  endDateTimeParam: unknown,
): { startDateTime: Dayjs; endDateTime: Dayjs } => {
  if (!startDateTimeParam || !endDateTimeParam) throw new Error('Invalid date/time values.');

  let startDateTime: Dayjs;
  let endDateTime: Dayjs;

  try {
    // @ts-expect-error Handle errors in the catch block
    startDateTime = dayjs(startDateTimeParam);
    // @ts-expect-error Handle errors in the catch block
    endDateTime = dayjs(endDateTimeParam);
  } catch (error) {
    throw new Error('Invalid date/time values.');
  }

  if (startDateTime.isBefore(getCurrentDateTime(), 'minute'))
    throw new Error('Start date/time must be not earlier than current date/time.');
  if (startDateTime.isAfter(endDateTime, 'minute') || startDateTime.isSame(endDateTime, 'minute'))
    throw new Error('Start date/time must be earlier than end date/time.');

  return {
    startDateTime,
    endDateTime,
  };
};

const isVehicleType = <T extends string>(type: unknown, allTypes: T[] | Readonly<T[]>): type is T =>
  allTypes.includes(type);

export const parseVehicleType = <T extends string>(
  type: unknown,
  allTypes: T[] | Readonly<T[]> | undefined,
): T => {
  if (!allTypes || allTypes.length === 0)
    throw new Error('No vehicle types provided for comparison.');
  if (!isVehicleType(type, allTypes)) throw new Error('Invalid vehicle type value.');

  return type;
};

export const parseEmail = (email: unknown): string => {
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email))
    throw new Error('Invalid email value.');

  return email;
};

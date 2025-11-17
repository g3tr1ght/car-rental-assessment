import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

/** Type predicate to narrow an unknown error to `FetchBaseQueryError` */
const isFetchBaseQueryError = (error: unknown): error is FetchBaseQueryError => {
  return typeof error === 'object' && error != null && 'status' in error;
};

/** Type predicate to narrow an unknown error to an object with a string 'message' property */
const isCustomError = (
  error: unknown,
): error is FetchBaseQueryError & { data: { error: { message: string } } } => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return isFetchBaseQueryError(error) && typeof (error as any).data?.error?.message === 'string';
};

export const formatError = (
  error:
    | FetchBaseQueryError
    | SerializedError
    | (FetchBaseQueryError & { error: { message: string } }),
): string => {
  if (isCustomError(error)) return error.data.error.message;

  return 'Unknown error.';
};

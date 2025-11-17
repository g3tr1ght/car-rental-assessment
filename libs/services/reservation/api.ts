import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';

type VehicleType = {
  type: string;
  name: string;
  description1: string;
  description2: string;
  image: string;
  price: string;
  totalCost: string;
  isAvailable: boolean;
};

type GetVehicleTypesResponse = { data: VehicleType[] };

type Reservation = {
  id: number;
  email: string;
  type: string;
  name: string;
  startDateTime: string;
  endDateTime: string;
  price: number;
  totalCost: number;
  currency: string;
  message: string;
};

type CreateReservationResponse = { data: Reservation };

type ErrorResponse = FetchBaseQueryError & { error: { message: string } };

export const reservationApi = createApi({
  reducerPath: 'reservation-api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getVehicleTypes: builder.query<
      GetVehicleTypesResponse['data'],
      { startDateTime: string | null; endDateTime: string | null }
    >({
      query: (params) => ({ url: '/vehicle-types', params }),
      transformResponse: (response: GetVehicleTypesResponse) => response.data,
      transformErrorResponse: (response: ErrorResponse) => response,
    }),
    createReservation: builder.mutation<
      CreateReservationResponse['data'],
      {
        type: string | null;
        email: string | null;
        startDateTime: string | null;
        endDateTime: string | null;
      }
    >({
      query: (params) => ({ url: '/reserve', method: 'POST', body: params }),
      transformResponse: (response: CreateReservationResponse) => response.data,
      transformErrorResponse: (response: ErrorResponse) => response,
    }),
  }),
});

export const { useGetVehicleTypesQuery, useCreateReservationMutation } = reservationApi;

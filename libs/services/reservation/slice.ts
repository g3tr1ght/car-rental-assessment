import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import {
  DEFAULT_END_DATE_TIME,
  DEFAULT_START_DATE_TIME,
} from '@/libs/services/reservation/constants';

export type Field<Value = string | null> = {
  value: Value;
  error: string | null;
};

export type ReservationState = {
  startDateTime: Field;
  endDateTime: Field;
  vehicleType: Field;
  email: Field;
};

export const reservationSlice = createSlice({
  name: 'reservation',
  initialState: {
    startDateTime: {
      value: DEFAULT_START_DATE_TIME,
      error: null,
    },
    endDateTime: {
      value: DEFAULT_END_DATE_TIME,
      error: null,
    },
    vehicleType: {
      value: null,
      error: null,
    },
    email: {
      value: null,
      error: null,
    },
  } satisfies ReservationState as ReservationState,
  reducers: {
    updateStartDateTime: (state, action: PayloadAction<string>) => {
      state.startDateTime.value = action.payload;
    },
    updateEndDateTime: (state, action: PayloadAction<string>) => {
      state.endDateTime.value = action.payload;
    },
    updateVehicleType: (state, action: PayloadAction<string>) => {
      state.vehicleType.value = action.payload;
    },
    updateEmail: (state, action: PayloadAction<string>) => {
      state.email.value = action.payload;
    },
    updateError: (state, action: PayloadAction<[keyof ReservationState, string | null]>) => {
      const [field, error] = action.payload;
      state[field].error = error || null;
    },
  },
  selectors: {
    selectStartDateTime: (state) => state.startDateTime,
    selectEndDateTime: (state) => state.endDateTime,
    selectVehicleType: (state) => state.vehicleType,
    selectEmail: (state) => state.email,
  },
});

export const {
  updateStartDateTime,
  updateEndDateTime,
  updateVehicleType,
  updateEmail,
  updateError,
} = reservationSlice.actions;

export const { selectEmail, selectEndDateTime, selectStartDateTime, selectVehicleType } =
  reservationSlice.selectors;

import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';

import { reservationApi, reservationSlice } from '@/libs/services/reservation';

const reducer = combineSlices(reservationSlice, reservationApi);

export const store = configureStore({
  reducer,
  devTools: process.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(reservationApi.middleware),
});

export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();

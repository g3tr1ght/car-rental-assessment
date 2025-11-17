import { createSelector } from '@reduxjs/toolkit';

import { reservationApi } from '@/libs/services/reservation/api';
import {
  selectEndDateTime,
  selectStartDateTime,
  selectVehicleType,
} from '@/libs/services/reservation/slice';

export const selectVehicleTypes = createSelector(
  [(store) => store, selectStartDateTime, selectEndDateTime],
  (store, startDateTime, endDateTime) =>
    reservationApi.endpoints.getVehicleTypes.select({
      startDateTime: startDateTime.value,
      endDateTime: endDateTime.value,
    })(store).data,
);

export const selectSelectedVehicleType = createSelector(
  [selectVehicleType, selectVehicleTypes],
  (vehicleType, vehicleTypes) =>
    vehicleTypes?.find((vehicle) => vehicle.type === vehicleType.value),
);

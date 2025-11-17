import type { Dispatch } from '@reduxjs/toolkit';

import { selectVehicleTypes } from '@/libs/services/reservation/selectors';
import {
  updateEmail,
  updateEndDateTime,
  updateError,
  updateStartDateTime,
  updateVehicleType,
} from '@/libs/services/reservation/slice';
import type { ReservationState } from '@/libs/services/reservation/slice';
import { ensureISOString } from '@/libs/utils/date';
import { parseEmail, parseStartEndDateTime, parseVehicleType } from '@/libs/validators';

export const validateFields =
  (fields: { [key: string]: string }) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (dispatch: Dispatch, getState: () => any): boolean => {
    let isValid = true;
    const keys = Object.keys(fields) as Array<keyof ReservationState>;
    keys.forEach((key) => {
      try {
        switch (key) {
          case 'startDateTime': {
            const { startDateTime } = parseStartEndDateTime(
              fields['startDateTime'],
              fields['endDateTime'],
            );
            dispatch(updateStartDateTime(ensureISOString(startDateTime)));
            break;
          }
          case 'endDateTime': {
            const { endDateTime } = parseStartEndDateTime(
              fields['startDateTime'],
              fields['endDateTime'],
            );
            dispatch(updateEndDateTime(ensureISOString(endDateTime)));
            break;
          }
          case 'vehicleType': {
            const state = getState();
            const vehicleTypes = selectVehicleTypes(state)?.map((vehicle) => vehicle.type);
            const vehicleType = parseVehicleType(fields['vehicleType'], vehicleTypes);
            dispatch(updateVehicleType(vehicleType));
            break;
          }
          case 'email': {
            const email = parseEmail(fields['email']);
            dispatch(updateEmail(email));
            break;
          }
        }
      } catch (error) {
        isValid = false;
        if (error instanceof Error) {
          dispatch(updateError([key, error.message]));
        }
      }
    });

    return isValid;
  };

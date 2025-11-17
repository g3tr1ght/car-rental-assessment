/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { useSelector } from 'react-redux';

import {
  useCreateReservationMutation,
  useGetVehicleTypesQuery,
} from '@/libs/services/reservation/api';
import {
  selectEmail,
  selectEndDateTime,
  selectStartDateTime,
  selectVehicleType,
} from '@/libs/services/reservation/slice';

export const useVehicleTypes = () => {
  const startDateTime = useSelector(selectStartDateTime);
  const endDateTime = useSelector(selectEndDateTime);

  return useGetVehicleTypesQuery({
    startDateTime: startDateTime.value,
    endDateTime: endDateTime.value,
  });
};

export const useSelectedVehicleType = () => {
  const vehicleType = useSelector(selectVehicleType);
  const { data } = useVehicleTypes();

  return data?.find((vehicle) => vehicle.type === vehicleType.value);
};

export const useCreateReservation = () => {
  const startDateTime = useSelector(selectStartDateTime).value;
  const endDateTime = useSelector(selectEndDateTime).value;
  const type = useSelector(selectVehicleType).value;
  const email = useSelector(selectEmail).value;

  const [createReservation, result] = useCreateReservationMutation({
    fixedCacheKey: 'createReservation',
  });

  return {
    createReservation: () => createReservation({ startDateTime, endDateTime, type, email }),
    result,
  };
};

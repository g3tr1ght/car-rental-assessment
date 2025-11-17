import type { Dayjs } from 'dayjs';

import { db } from '@/app/api/db';

export const getAllVehicles = (): (typeof db)['vehicleTypes'] => {
  const result = db.vehicleTypes;

  return result;
};

export const getAllVehicleTypes = (): Array<(typeof db)['vehicleTypes'][number]['type']> => {
  const result = db.vehicleTypes.map((vehicle) => vehicle.type);

  return result;
};

export const getVehicleByType = (type: string): (typeof db)['vehicleTypes'][number] | undefined => {
  const allVehicles = getAllVehicles();
  const result = allVehicles.find((vehicle) => vehicle.type === type);

  return result;
};

export const isAvailable = (params: {
  type: string;
  startDateTime: Dayjs;
  endDateTime: Dayjs;
}): boolean => {
  const total = Number(getVehicleByType(params.type)?.total);
  if (total < 1) return false;

  const reservationsByType = db.reservations.filter(
    (reservation) => reservation.type === params.type,
  );

  let intersections = 0;

  for (let i = 0; i < reservationsByType.length; ++i) {
    const isIntersecting = !(
      params.endDateTime.isBefore(reservationsByType[i].startDateTime) ||
      params.startDateTime.isAfter(reservationsByType[i].endDateTime)
    );
    if (isIntersecting) {
      ++intersections;

      if (intersections >= total) {
        return false;
      }
    }
  }

  return true;
};

// Assuming partial days totals as full day
export const getTotalCost = (params: {
  price: number;
  startDateTime: Dayjs;
  endDateTime: Dayjs;
}): number => {
  const days = Math.ceil(params.endDateTime.diff(params.startDateTime, 'day', true));

  return params.price * days;
};

export const createReservation = (params: {
  type: string;
  email: string;
  startDateTime: Dayjs;
  endDateTime: Dayjs;
}): {
  id: number;
  email: string;
  type: string;
  startDateTime: string;
  endDateTime: string;
  price: number;
  totalCost: number;
  currency: string;
} => {
  const { type, email, startDateTime, endDateTime } = params;
  // We can assume that the vehicle exists, because vehicle type must be validated in the early stage of request lifecycle along with all other request parameters
  const vehicle = getVehicleByType(type)!;
  const totalCost = getTotalCost({ price: vehicle.price, ...params });
  // Autoincrement
  const id = db.reservations.length === 0 ? 0 : db.reservations[db.reservations.length - 1].id + 1;
  const data = {
    id,
    email,
    type,
    name: vehicle.name,
    startDateTime: startDateTime.toISOString(),
    endDateTime: endDateTime.toISOString(),
    price: vehicle.price,
    totalCost,
    currency: vehicle.currency,
  };
  db.reservations.push(data);

  return data;
};

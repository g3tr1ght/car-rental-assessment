import type { NextRequest } from 'next/server';

import type { Dayjs } from 'dayjs';

import { getAllVehicles, getTotalCost, isAvailable } from '@/app/api/utils';
import { parseStartEndDateTime } from '@/libs/validators';

type ParsedRequestParams = { startDateTime: Dayjs; endDateTime: Dayjs };

// This would rather require schema parser like zod
const parseParams = (request: NextRequest): ParsedRequestParams => {
  const startDateTimeParam = request.nextUrl.searchParams.get('startDateTime');
  const endDateTimeParam = request.nextUrl.searchParams.get('endDateTime');
  const result = parseStartEndDateTime(startDateTimeParam, endDateTimeParam);

  return result;
};

export async function GET(request: NextRequest): Promise<Response> {
  let params: ParsedRequestParams;
  try {
    params = parseParams(request);
  } catch (error) {
    if (error instanceof Error) {
      return Response.json({ error: { message: error.message } }, { status: 400 });
    }

    return Response.json({ error: { message: 'Unknown error.' } }, { status: 500 });
  }

  const allVehicles = getAllVehicles();
  const data = allVehicles.map((vehicle) => {
    const isVehicleAvailable = isAvailable({ type: vehicle.type, ...params });
    const totalCost = getTotalCost({ price: vehicle.price, ...params });

    return {
      type: vehicle.type,
      name: vehicle.name,
      description1: vehicle.description1,
      description2: vehicle.description2,
      image: vehicle.image,
      price: `$${vehicle.price}`,
      totalCost: `$${totalCost}`,
      isAvailable: isVehicleAvailable,
    };
  });

  return Response.json({ data });
}

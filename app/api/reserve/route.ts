import type { NextRequest } from 'next/server';

import type { Dayjs } from 'dayjs';

import { createReservation, getAllVehicleTypes, isAvailable } from '@/app/api/utils';
import { parseEmail, parseStartEndDateTime, parseVehicleType } from '@/libs/validators';

type RequestBody = {
  type: string;
  email: string;
  startDateTime: string;
  endDateTime: string;
};

type ParsedRequestParams = {
  type: string;
  email: string;
  startDateTime: Dayjs;
  endDateTime: Dayjs;
};

// This would rather require schema parser like zod
const parseParams = async (request: NextRequest): Promise<ParsedRequestParams> => {
  const body: RequestBody = await request.json();
  const { startDateTime, endDateTime } = parseStartEndDateTime(
    body.startDateTime,
    body.endDateTime,
  );
  const allVehicleTypes = getAllVehicleTypes();
  const type = parseVehicleType(body.type, allVehicleTypes);
  const email = parseEmail(body.email);

  return {
    type,
    email,
    startDateTime,
    endDateTime,
  };
};

export async function POST(request: NextRequest): Promise<Response> {
  let params: ParsedRequestParams;
  try {
    params = await parseParams(request);
  } catch (error) {
    if (error instanceof Error) {
      return Response.json({ error: { message: error.message } }, { status: 400 });
    }

    return Response.json({ error: { message: 'Unknown error.' } }, { status: 500 });
  }

  const isVehicleAvailable = isAvailable(params);
  if (!isVehicleAvailable) {
    return Response.json(
      { error: { message: 'This vehicle is unavailable for the time selected.' } },
      { status: 400 },
    );
  }

  const reservation = createReservation(params);
  const data = {
    ...reservation,
    message: 'Reservation created.',
  };

  return Response.json({ data }, { status: 201 });
}

import { BookingStatus, Status } from "../../../generated/prisma/enums.ts";
import { prisma } from "../../lib/prisma.js";

export const saveBooking = async (data) => {
  const { bookedById, propertyId, ...payload } = data;
  const booking = await prisma.booking.create({
    data: {
      ...payload,
      bookedBy: {
        connect: {
          id: bookedById,
        },
      },
      property: {
        connect: {
          id: propertyId,
          status: Status.APPROVED,
        },
      },
    },
    include: {
      bookedBy: true,
      property: true,
    },
  });
  return booking;
};

export const existingBooking = async ({ propertyId, startDate, endDate }) => {
  const booking = await prisma.booking.findFirst({
    where: {
      propertyId,
      status: {
        in: [
          BookingStatus.APPROVED,
          BookingStatus.PENDING,
          BookingStatus.CHECKED_IN,
        ],
      },
      startDate: {
        lte: endDate,
      },
      endDate: {
        gte: startDate,
      },
    },
  });
  return booking;
};

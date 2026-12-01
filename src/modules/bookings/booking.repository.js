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

export const getAllForAdmin = async () => {
  const bookings = await prisma.booking.findMany({
    include: {
      bookedBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      property: {
        select: {
          id: true,
          address: true,
          title: true,
          stateId: true,
          cityId: true,
          rentType: true,
          price: true,
          createdBy: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
        },
      },
    },
  });
  return bookings;
};

export const getAllForPropertyOwner = async (userId) => {
  const bookings = await prisma.booking.findMany({
    where: {
      property: {
        is: {
          createdById: userId,
        },
      },
    },
    include: {
      bookedBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      property: {
        select: {
          id: true,
          address: true,
          title: true,
          stateId: true,
          cityId: true,
          rentType: true,
          price: true,
        },
      },
    },
  });
  return bookings;
};

export const getAllForCustomer = async (userId) => {
  const bookings = await prisma.booking.findMany({
    where: {
      bookedById: userId,
    },
    include: {
      property: {
        select: {
          id: true,
          address: true,
          title: true,
          stateId: true,
          cityId: true,
          rentType: true,
          price: true,
        },
      },
    },
  });

  return bookings;
};

import {
  BookingStatus,
  Role,
  Status,
} from "../../../generated/prisma/enums.ts";
import { prisma } from "../../lib/prisma.js";
import {
  getExpectedBookingStatus,
  getNewBookingStatus,
} from "../../utils/booking.utils.js";

import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";

dayjs.extend(utc);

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

export const updateStatus = async ({
  status,
  bookingIdPrimary,
  userId,
  userRole,
}) => {
  const booking = await prisma.booking.update({
    where: {
      id: bookingIdPrimary,
      status: getExpectedBookingStatus(status),
      bookedById: userRole === Role.CUSTOMER ? userId : undefined,
      property:
        userRole === Role.PROPERTY_OWNER
          ? {
              createdById: userId,
            }
          : undefined,
      startDate: {
        lte: dayjs.utc().toDate(),
      },
      endDate: {
        gte: dayjs.utc().toDate(),
      },
    },
    data: {
      status: getNewBookingStatus(status),
    },
  });
  return booking;
};

export const getCurrentAndUpcomingBookings = async (propertyId) => {
  const bookings = await prisma.booking.findMany({
    where: {
      propertyId: propertyId,
      endDate: {
        gt: dayjs.utc().toDate(),
      },
    },
  });
  return bookings;
};

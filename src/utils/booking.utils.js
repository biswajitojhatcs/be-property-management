import crypto from "crypto";
import dayjs from "dayjs";
import { BookingStatus } from "../../generated/prisma/enums.ts";

export const generateBookingId = () => {
  const date = dayjs().format("YYMMDD");
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `BKG-${date}-${suffix}`;
};

const configBookingStatus = {
  APPROVED: {
    expectedStatus: BookingStatus.PENDING,
    newStatus: BookingStatus.APPROVED,
  },
  REJECTED: {
    expectedStatus: BookingStatus.PENDING,
    newStatus: BookingStatus.REJECTED,
  },
  CANCELLED: {
    expectedStatus: BookingStatus.PENDING,
    newStatus: BookingStatus.CANCELLED,
  },
  CHECKED_IN: {
    expectedStatus: BookingStatus.APPROVED,
    newStatus: BookingStatus.CHECKED_IN,
  },
  CHECKED_OUT: {
    expectedStatus: BookingStatus.CHECKED_IN,
    newStatus: BookingStatus.CHECKED_OUT,
  },
};

export const getExpectedBookingStatus = (bookingStatus) => {
  return configBookingStatus[bookingStatus].expectedStatus;
};

export const getNewBookingStatus = (bookingStatus) => {
  return configBookingStatus[bookingStatus].newStatus;
};

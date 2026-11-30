import { BookingStatus } from "../../../generated/prisma/enums.ts";
import { generateBookingId } from "../../utils/booking.utils.js";
import * as bookingRepository from "./booking.repository.js";

export const createBooking = async ({
  startDate,
  endDate,
  propertyId,
  bookedById,
}) => {
  const booking = await bookingRepository.saveBooking({
    startDate,
    endDate,
    propertyId,
    bookedById,
    bookingId: generateBookingId(),
    status: BookingStatus.PENDING,
  });
  return booking;
};

export const isExistingBooking = async ({ propertyId, startDate, endDate }) => {
  const existingBooking = await bookingRepository.existingBooking({
    propertyId,
    startDate,
    endDate,
  });
  return Boolean(existingBooking);
};

import { BookingStatus, Role } from "../../../generated/prisma/enums.ts";
import { generateBookingId } from "../../utils/booking.utils.js";
import * as bookingRepository from "./booking.repository.js";
import stateList from "../../../data/india_states_uts.json" with { type: "json" };
import cityList from "../../../data/india_cities.json" with { type: "json" };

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

export const getAllBookings = async ({ userId, userRole }) => {
  let bookings = [];
  if (userRole === Role.ADMIN) {
    bookings = await bookingRepository.getAllForAdmin();
  } else if (userRole === Role.PROPERTY_OWNER) {
    bookings = await bookingRepository.getAllForPropertyOwner(userId);
  } else if (userRole === Role.CUSTOMER) {
    bookings = await bookingRepository.getAllForCustomer(userId);
  }
  return bookings.map((booking) => ({
    ...booking,
    property: {
      ...booking.property,
      state: stateList.find((state) => state.id === booking.property.stateId),
      city: cityList.find((city) => city.id === booking.property.cityId),
    },
  }));
};

export const updateBookingStatus = async ({
  userId,
  userRole,
  bookingIdPrimary,
  status,
}) => {
  const booking = await bookingRepository.updateStatus({
    bookingIdPrimary,
    userId,
    userRole,
    status,
  });
  return booking;
};

export const getCurrentAndUpcomingBookings = async (propertyId) => {
  const bookings =
    await bookingRepository.getCurrentAndUpcomingBookings(propertyId);
  return bookings;
};

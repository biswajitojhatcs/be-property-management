import { BookingStatus, Role } from "../../../generated/prisma/enums.ts";
import * as bookingService from "./booking.service.js";

export const createBooking = async (req, res) => {
  const isExistingBooking = await bookingService.isExistingBooking({
    propertyId: req.validated.body.propertyId,
    startDate: req.validated.body.startDate,
    endDate: req.validated.body.endDate,
  });
  if (isExistingBooking) {
    return res
      .status(400)
      .json({ message: "Booking date is overlapping with existing booking." });
  }
  const booking = await bookingService.createBooking({
    ...req.validated.body,
    bookedById: req.user.id,
  });
  return res
    .status(201)
    .json({ message: "Booked successfully.", data: booking });
};

export const getBookings = async (req, res) => {
  const user = req.user;
  const bookingList = await bookingService.getAllBookings({
    userId: user.id,
    userRole: user.role,
  });
  return res.status(200).json(bookingList);
};

export const updateBookingStatus = async (req, res) => {
  const user = req.user;
  const payload = req.validated.body;
  if (
    (user.role === Role.CUSTOMER &&
      payload.bookingStatus !== BookingStatus.CANCELLED) ||
    (user.role === Role.PROPERTY_OWNER &&
      ![
        BookingStatus.APPROVED,
        BookingStatus.REJECTED,
        BookingStatus.CHECKED_IN,
        BookingStatus.CHECKED_OUT,
      ].includes(payload.bookingStatus))
  ) {
    return res.status(400).json({ message: "Please provide a valid status" });
  }

  const booking = await bookingService.updateBookingStatus({
    bookingIdPrimary: payload.bookingId,
    status: payload.bookingStatus,
    userId: user.id,
    userRole: user.role,
  });
  return res.status(200).json({
    message: "Status updated successfully.",
    data: booking,
  });
};

export const getCurrentAndUpcomingBookings = async (req, res) => {
  const bookings = await bookingService.getCurrentAndUpcomingBookings(
    req.validated.params.propertyId,
  );
  return res.status(200).json(bookings);
};

import { Router } from "express";
import {
  createBooking,
  getBookings,
  getCurrentAndUpcomingBookings,
  updateBookingStatus,
} from "./booking.controller.js";
import { authorize } from "../../middlewares/auth.middleware.js";
import { Role } from "../../../generated/prisma/enums.ts";
import validate from "../../middlewares/validate.middleware.js";
import {
  bookingParamsSchema,
  createBookingSchema,
  updateBookingStatusSchema,
} from "./booking.validator.js";

const router = Router();

router.post(
  "/create",
  authorize(Role.CUSTOMER),
  validate(createBookingSchema),
  createBooking,
);

router.get("/getAll", getBookings);

router.post(
  "/updateStatus",
  authorize(Role.PROPERTY_OWNER, Role.CUSTOMER),
  validate(updateBookingStatusSchema),
  updateBookingStatus,
);

router.get(
  "/currentAndUpcomingBookings/:propertyId",
  authorize(Role.CUSTOMER),
  validate(bookingParamsSchema),
  getCurrentAndUpcomingBookings,
);

export default router;

import { Router } from "express";
import { createBooking } from "./booking.controller.js";
import { authorize } from "../../middlewares/auth.middleware.js";
import { Role } from "../../../generated/prisma/enums.ts";
import validate from "../../middlewares/validate.middleware.js";
import { createBookingSchema } from "./booking.validator.js";

const router = Router();

router.post(
  "/create",
  authorize(Role.CUSTOMER),
  validate(createBookingSchema),
  createBooking,
);

export default router;

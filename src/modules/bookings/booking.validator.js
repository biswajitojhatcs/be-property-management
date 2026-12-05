import { z } from "zod";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import { BookingStatus } from "../../../generated/prisma/enums.ts";

dayjs.extend(utc);

export const createBookingSchema = z.object({
  body: z
    .object({
      startDate: z.iso.datetime({
        offset: false,
        error: "Please provide a valid start date in UTC.",
      }),
      endDate: z.iso.datetime({
        offset: false,
        error: "Please provide a valid end date in UTC.",
      }),
      propertyId: z.number({ error: "Property Id is required." }),
    })
    .superRefine((data, ctx) => {
      const start = dayjs.utc(data.startDate);
      const end = dayjs.utc(data.endDate);
      const today = dayjs.utc().startOf("day");

      if (start.isBefore(today)) {
        ctx.addIssue({
          code: "custom",
          path: ["startDate"],
          message: "Start date must be today or later.",
        });
      }
      if (end.isBefore(today)) {
        ctx.addIssue({
          code: "custom",
          path: ["endDate"],
          message: "End date must be today or later.",
        });
      }
      if (start.isAfter(end)) {
        ctx.addIssue({
          code: "custom",
          path: ["endDate"],
          message: "End date must be on or after start date.",
        });
      }
    }),
});

export const updateBookingStatusSchema = z.object({
  body: z.object({
    bookingId: z.number({ error: "Booking id must be a number." }),
    bookingStatus: z.enum(
      [
        BookingStatus.APPROVED,
        BookingStatus.REJECTED,
        BookingStatus.CANCELLED,
        BookingStatus.CHECKED_IN,
        BookingStatus.CHECKED_OUT,
      ],
      {
        error: "Please provide a valid status.",
      },
    ),
  }),
});

export const bookingParamsSchema = z.object({
  params: z.object({
    propertyId: z.coerce.number({
      error: "Property id must be a valid number.",
    }),
  }),
});

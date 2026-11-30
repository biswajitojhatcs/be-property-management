import crypto from "crypto";
import dayjs from "dayjs";

export const generateBookingId = () => {
  const date = dayjs().format("YYMMDD");
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `BKG-${date}-${suffix}`;
};

/*
  Warnings:

  - A unique constraint covering the columns `[bookingId]` on the table `bookings` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `bookings_bookingId_key` ON `bookings`(`bookingId`);

const axios = require('axios')
const { serverConfig } = require('../config')
const AppError = require("../utils/errors/app-error")
const { StatusCodes } = require("http-status-codes")
const { BOOKING_STATUS } = require('../utils/constant');
const { BOOKED, CANCELLED } = BOOKING_STATUS;
const { BookingRepository } = require("../repositories")
const db = require('../models')
const bookingRepository = new BookingRepository()
async function createBooking(data) {
   const transaction = await db.sequelize.transaction()
   try {
      const flights = await axios.get(`${serverConfig.SEARCH_SERVICE}/api/v1/flights/${data.flightId}`)
      const flightData = flights.data.data
      if (data.seats > flightData.totalSeats) {
         throw new AppError("Not Enough Seats available", StatusCodes.BAD_REQUEST)
      }
      const totalPrice = data.seats * flightData.price
      const bookingPayload = {
         ...data, totalCost: totalPrice
      }
      const booking = await bookingRepository.createBooking(bookingPayload, transaction);
      await axios.patch(`${serverConfig.SEARCH_SERVICE}/api/v1/flights/${data.flightId}/seats`, {
         flightId: data.flightId,
         seats: data.seats
      })
      await transaction.commit()
      console.log(booking)
      return booking
   } catch (error) {
      await transaction.rollback()
      throw error
   }
}

async function makePayment(data) {

   const transaction = await db.sequelize.transaction()
   try {
      const booking = await bookingRepository.getBooking(data, transaction)

      if (booking.status === CANCELLED) {
         throw new AppError("Booking Cancelled", StatusCodes.BAD_REQUEST)
      }
      const bookingTime = new Date(booking.createdAt);
      const curentTime = new Date();
      if (curentTime - bookingTime > 300000) {
         await cancelBooking(data, transaction);
         throw new AppError("Booking Expired", StatusCodes.BAD_REQUEST)
      }
      if (Number(booking.dataValues.totalCost) !== Number(data.totalCost)) {
         throw new AppError("Total Cost Mismatch", StatusCodes.BAD_REQUEST)
      }
      if (booking.dataValues.userId !== Number(data.userId)) {
         throw new AppError("UserId Mismatch", StatusCodes.BAD_REQUEST)
      }
      const response = await bookingRepository.updateBooking(data.bookingId, { status: BOOKED }, transaction);
      await transaction.commit()
      return response
   } catch (error) {
      console.log(error)
      await transaction.rollback()
      throw error
   }
}

async function cancelBooking(data) {
   const transaction = await db.sequelize.transaction()
   try {
      const booking = await bookingRepository.getBooking(data, transaction)
      if (booking.status === CANCELLED) {
         await transaction.commit()
         return SVGComponentTransferFunctionElement
      }
      await axios.patch(`${serverConfig.SEARCH_SERVICE}/api/v1/flights/${booking.flightId}/seats`, {
         flightId: booking.flightId,
         seats: booking.noOfSeats,
         dec: false
      })
      await bookingRepository.updateBooking(data.bookingId, { status: CANCELLED }, transaction);
      await transaction.commit()
   } catch (error) {
      await transaction.rollback()
      throw error
   }
}

async function cancelOldBookings() {
   try {
      const time = new Date(new Date() - 1000 * 300);
      const response = await bookingRepository.cancelOldBookings(time);
      return response;
   } catch (error) {
      throw error
   }
}


async function getBooking(id) {
   try {
      const booking = await bookingRepository.get(id);
      return booking
   } catch (error) {
      throw error
   }
}
module.exports = {
   createBooking,
   makePayment,
   cancelBooking,
   cancelOldBookings,
   getBooking
}
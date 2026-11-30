const {BookingService} = require('../services')
const { StatusCodes } = require('http-status-codes')
const { SuccessResponse } = require('../utils/common')
const { ErrorResponse } = require('../utils/common')

async function createBooking(req,res){
   const data = {
      flightId:req.body.flightId,
      seats:req.body.seats,
      userId:req.body.userId
   }
   const response = await BookingService.createBooking(data)
   return res
      .status(StatusCodes.OK)
      .json(SuccessResponse('Successfully created the booking', response))
}

async function makePayment(req,res){
   const data = {
      bookingId:req.body.bookingId,
      userId:req.body.userId,
      totalCost:req.body.totalCost
   }
   try{
      const response = await BookingService.makePayment(data)
   return res
      .status(StatusCodes.OK)
      .json(SuccessResponse('Successfully made the payment', response))
   }catch(error){
       ErrorResponse.error = error;
      ErrorResponse.message = 'Something went wrong while creating Payments'
     return res.status(error.statusCode).json(ErrorResponse)
   }
   
}

async function getBooking(req,res){
   try{
      const response = await BookingService.getBooking(req.params.id);
      return res
         .status(StatusCodes.OK)
         .json(SuccessResponse('Successfully fetched the booking', response))
   } catch (error) {
      ErrorResponse.error = error;
      ErrorResponse.message = 'Something went wrong while fetching the booking';
      return res.status(error.statusCode).json(ErrorResponse);
   }
}
module.exports ={
    createBooking,
    makePayment,
    getBooking
}
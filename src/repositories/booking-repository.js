const CrudRepository = require('./crud-repository')
const {Booking,User} = require('../models')
const {Op} = require('sequelize')
const { BOOKING_STATUS } = require('../utils/constant');
const { BOOKED, CANCELLED } = BOOKING_STATUS;
const {logger} = require('../config')
const { sendDataToQueue } = require('../utils/queue');
class BookingRepository extends CrudRepository{
    constructor(){
        super(Booking)
    }

    async createBooking(data,transaction){
        const payload = {
            flightId:data.flightId,
            userId:data.userId,
            noOfSeats:data.seats,
            totalCost:data.totalCost
        }
      return Booking.create(payload,{transaction:transaction})
    }
    async getBooking(data,transaction){
        try{
        const record = await Booking.findByPk(data.bookingId,{transaction:transaction});
        return record;
        }catch(error){
            throw error
        }
    }

    async updateBooking(id, data, transaction) {
    try {
        const [affectedRows] = await Booking.update(data, {
            where: { id: id },
            transaction: transaction
        });

        if (affectedRows === 0) {
            throw new AppError("Requested resource not found", StatusCodes.NOT_FOUND);
        }

        // fetch the updated booking, with the user included
        const booking = await Booking.findByPk(id, {
            include: [{ model: User, required: true, as: 'user' }],
            transaction: transaction
        });
        sendDataToQueue({
            recepientEmail: booking.user.email,
            subject: 'Booking Confirmed',
            text: `Booking successful for ${booking.noOfSeats} seats on flight ${booking.flightId}. Total cost: ${booking.totalCost}.`
        })
        return booking;
    } catch (error) {
        logger.error('Something went wrong in the Crud Repo:update');
        throw error;
    }
}

    async cancelOldBookings(time){
        try{
            const respone =  await Booking.update({status:CANCELLED},{
                where:{
                    [Op.and]:
                    [
                        {status:{[Op.ne]:BOOKED}},
                        {createdAt:{[Op.lt]:time}},
                        {status:{[Op.ne]:CANCELLED}}
                    ]
                }
            })
            return respone;
        }catch(error){
            throw error
        }
    }
}

module.exports=BookingRepository
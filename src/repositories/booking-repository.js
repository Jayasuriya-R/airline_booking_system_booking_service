const CrudRepository = require('./crud-repository')
const {Booking} = require('../models')
const {Op} = require('sequelize')
const { BOOKING_STATUS } = require('../utils/constant');
const { BOOKED, CANCELLED } = BOOKING_STATUS;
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

    async updateBooking(id,data,transaction){
         try {
            const response = await Booking.update(data,{
                where:{
                    id:id
                }
            },{ transaction:transaction});
            if(response[0] === 0){
                throw new AppError("Requested resource not found",StatusCodes.NOT_FOUND)
            }
            return response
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
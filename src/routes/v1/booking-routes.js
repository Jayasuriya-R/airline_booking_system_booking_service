const express = require('express')
const {BookingController} = require('../../controllers')
const router = express.Router()

const {BookingMiddleware} = require('../../middleware')

router.post('/',BookingController.createBooking)
router.post('/payment',BookingMiddleware.verifyDuplicatePayment,BookingController.makePayment)
router.get('/:id',BookingController.getBooking)

module.exports = router
const cron = require('node-cron')
const {BookingService} = require('../../services')

function scheduleCron(){
cron.schedule('*/30 * * * *', async() => {
  console.log('running a task every minute');
  const response = await BookingService.cancelOldBookings();
  console.log('Cancelled old bookings:', response);
});
}

module.exports = scheduleCron;


const amqplib = require('amqplib')
const {serverConfig}  = require('../../config')
let connection, channel;
async function connectQueue(){
    try {
         connection = await amqplib.connect(serverConfig.MESSAGE_QUEUE_URL);
         channel = await connection.createChannel();

        await channel.assertQueue(serverConfig.MESSAGE_QUEUE_NAME);
    } catch (error) {
        console.error('Error connecting to RabbitMQ:', error);
    }
}

async function sendDataToQueue(data){
    try {
        await channel.sendToQueue(serverConfig.MESSAGE_QUEUE_NAME, Buffer.from(JSON.stringify(data)));
    } catch (error) {
        console.error('Error sending data to RabbitMQ:', error);
    }
}

module.exports = { connectQueue, sendDataToQueue };
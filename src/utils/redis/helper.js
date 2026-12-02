const {client} = require('./redisClient');

async function setIfNotExists(key, ttlExpires, value) {
    try {
        const result = await client.set(
            key,
            JSON.stringify(value),
            {
                EX: ttlExpires,
                NX: true
            }
        );

        return result === 'OK';
    } catch (err) {
        console.error('Redis error:', err);
        throw err;
    }
}


function buildSearchKey(userId) {
    return `booking:flights:Idempotency-Key:${userId || '0'}`;
}

module.exports = {setIfNotExists,buildSearchKey};
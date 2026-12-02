const { redisHelper } = require('../utils/redis');

const verifyDuplicatePayment = async (req, res, next) => {
    try {
        const idempotencyKey = req.headers['idempotency-key'];

        if (!idempotencyKey) {
            return res.status(400).json({
                error: 'Idempotency-Key header is required'
            });
        }

        const userId = req.body.userId; // Set by authentication middleware

        const cacheKey = `payment:${userId}:${idempotencyKey}`;

        const isNewRequest = await redisHelper.setIfNotExists(
            cacheKey,
            3600,
            { status: 'PROCESSING' }
        );

        if (!isNewRequest) {
            return res.status(409).json({
                error: 'Duplicate payment request'
            });
        }

        next();
    } catch (error) {
        next(error);
    }
};

module.exports = { verifyDuplicatePayment };
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "du har overskredet mængden af anmodninger, prøv igen om 15 minutter"
})

module.exports = limiter;
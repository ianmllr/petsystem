const mongoose = require('mongoose')

const activitySchema = new mongoose.Schema({
    type: {type: String, required: true},
    foodType: {type: String, required: true},
    amount: {type: String , required: true},
    timestamp: {type: Date, default: Date.now},
});

module.exports = mongoose.model('Activity', activitySchema);
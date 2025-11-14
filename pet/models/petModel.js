const mongoose = require("mongoose");
const activity = require('../models/activityModel').schema;

const petSchema = new mongoose.Schema({
    id: {type: String, autoIncrement: true},
    name: { type: String, unique: true, required: true },
    type: { type: String, required: true },
    age: { type: Number, required: true },
    activities: [activity]
});

module.exports = mongoose.model('Pet', petSchema);
const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    studentId: { type: String, required: true },
    studentName: { type: String, required: true },
    email: { type: String, required: true },
    eventName: { type: String, required: true },
    eventCategory: { type: String, required: true }
});

schema.index(
    { studentId: 1, eventName: 1 },
    { unique: true }
);

module.exports = mongoose.model("Registration", schema);
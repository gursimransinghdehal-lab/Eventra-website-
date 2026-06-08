const { mongoose } = require("mongoose");

const eventsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: { type: String },
    photo: {
        type: String,
       
    },
    isTrending: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['active', 'inactive']
    },
    address: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true,
    },
    eventDate: {
        type: Date,
        required: true,
    },
    eventTime: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now
    },



},
    { timestamps: true },
    {
        toJSON: { virtuals: true }, toObject: { virtuals: true }
    });




module.exports = mongoose.model("Event", eventsSchema);
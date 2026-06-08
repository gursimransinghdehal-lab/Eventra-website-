const { mongoose } = require("mongoose");
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: { type: String },
    email: {
        type: String,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: Number,
        required: true,
    },
    role: {
        type: String,
        enum: ['admin', "user"],
        default: "user"
    },
    status: { type: String, enum: ['active', 'inactive'], default: "active" },
    createdAt: {
        type: Date,
        default: Date.now
    },



},
    { timestamps: true },
    {
        toJSON: { virtuals: true }, toObject: { virtuals: true }
    });




module.exports = mongoose.model("User", userSchema);
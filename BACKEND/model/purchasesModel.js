const { mongoose } = require("mongoose");
const purchaseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
    // userId: {
    //     type: mongoose.Schema.Types.Mixed,
    //     required: true,
    // },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    eventPrice: {
      type: Number,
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
      default: Date.now,
    },
  },
  { timestamps: true },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);




module.exports = mongoose.model("Purchase", purchaseSchema);
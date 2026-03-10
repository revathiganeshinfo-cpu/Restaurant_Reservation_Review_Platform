import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant"
  },

  date: Date,

  time: String,

  partySize: Number,

  status: {
    type: String,
    default: "pending"
  }

}, { timestamps: true });

export default mongoose.model("Reservation", reservationSchema);

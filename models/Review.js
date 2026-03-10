import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
    },

    rating: Number,

    comment: String,

    images: [String],

    response: String,
  },
  { timestamps: true },
);

export default mongoose.model("Review", reviewSchema);

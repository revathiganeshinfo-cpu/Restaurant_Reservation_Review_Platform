import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({

  name: String,
  cuisine: String,
  priceRange: String,
  location: String,
  description: String,
  contact: String,

  images: [String],

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, { timestamps: true });

export default mongoose.model("Restaurant", restaurantSchema);
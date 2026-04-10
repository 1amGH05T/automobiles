import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
  title: String,
  price: Number,
  make: String,
  model: String,
  year: Number,
  images: [String]
}, { timestamps: true });

export default mongoose.model("Vehicle", vehicleSchema);
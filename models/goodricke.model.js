import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  product: {
    type: String,
    required: true,
  },
  opening: {
    type: Number,
    required: true,
    min: 0,
  },
  closing: {
    type: Number,
    required: true,
    min: 0,
  },
});

const goodrickeSchema = new mongoose.Schema(
  {
    location: {
      type: String,
      required: true,
      enum: ["Udita", "Utalika", "South City", "Urbana", "West Wind"],
    },
    date: {
      type: String, // storing as "DD/MM/YYYY"
      required: true,
    },
    stock: {
      type: [stockSchema],
      required: true,
      validate: [(val) => val.length > 0, "Stock array cannot be empty"],
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

const Goodricke = mongoose.model("Goodricke", goodrickeSchema);

export default Goodricke;

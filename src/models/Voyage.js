const mongoose = require("mongoose");
const Ship = require("../models/Ship");

const VoyageSchema = new mongoose.Schema({
  vessel_id: {
    type: String,
    required: true,
  },
  voyage_number: {
    type: String,
    required: true,
  },
  vessel_number: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Ship",
  },
  destination: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["PLANNED", "SAILING", " COMPLETED"],
    default: "PLANNED",
  },
  effective_route: {
    type: [String],
  },
});

module.exports = mongoose.model("Voyage", VoyageSchema);

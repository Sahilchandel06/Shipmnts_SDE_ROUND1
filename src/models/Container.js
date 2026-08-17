const mongoose = require("mongoose");
const Ship = require("../models/Ship");
const Voyage = require("../models/Voyage");

const ContainerSchema = new mongoose.Schema({
  voyage_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Voyage",
  },
  container_number: {
    type: String,
    required: true,
  },

  destination: {
    type: String,
    required: true,
  },
  due_date: {
    type: Date,
    required: true,
  },
  late_charge: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model("Container", ContainerSchema);

const express = require("express");

const Ship = require("../models/Ship");
const { SchemaTypeOptions } = require("mongoose");
const Voyage = require("../models/Voyage");
const Container = require("../models/Container");

const router = express.Router();

router.post("/vessels", async (req, res) => {
  const shipdata = req.body;

  let name = shipdata.name;
  let vessel_number = shipdata.vessel_number;
  let capacity = shipdata.capacity;

  if (!name || !vessel_number || !capacity) {
    return res.status(400).json({
      message: "name, vessel_number and capacity are required",
    });
  }

  if (capacity <= 0) {
    return res.status(400).json({
      message: "capacity must be a whole number greater than 0",
    });
  }

  const isalready = await Ship.findOne({ vessel_number: vessel_number });

  if (isalready) {
    return res.status(409).json({
      message: "A vessel with number ${isalready.vessel_number} already exists",
    });
  }

  const data = await Ship.create(shipdata);

  console.log(data);
  res.status(201).json({
    message: "Ship data added sucessfully",
    data: {
      id: data._id,
      data,
    },
  });
});

router.post("/voyages", async (req, res) => {
  const voyages = req.body;

  let vessel_id = voyages.vessel_id;
  let voyage_number = voyages.voyage_number;
  let destination = voyages.destination;

  if (!vessel_id || !voyage_number || !destination) {
    return res.status("400").json({
      message: "vessel_id, voyage_number and destination are required",
    });
  }

  const vessel_check = await Ship.findOne({ _id: vessel_id });

  if (!vessel_check) {
    return res.status(404).json({
      message: "Vessel Not Found",
    });
  }

  const isalready = await Voyage.findOne({ voyage_number: voyage_number });

  if (isalready) {
    return res.status(409).json({
      message: "A voyage with number  already exists",
    });
  }

  console.log("check Pass");

  const data = (await Voyage.create(voyages)).populate("Ship");

  console.log(data);
  res.status(201).json({
    message: "Voyage Added Sucessfully",
    data: {
      voyages,
    },
  });
});

router.post("/voyages/:id/container", async (req, res) => {
  const container = req.body;
  const id = req.params.id;

  let container_number = container.container_number;
  let due_date = container.due_date;
  let destination = container.destination;
  let late_charge = container.late_charge;

  if (!container_number || !due_date || !destination || !late_charge) {
    return res.status(400).json({
      message:
        "container_number, destination, due_date and late_charge are required",
    });
  }

  //   const vessel_check = await Ship.findOne({ _id: vessel_id });

  if (late_charge <= 0) {
    return res.status(400).json({
      message: "late_charge must be greater than ",
    });
  }

  const isalready = await Voyage.findOne({ _id: id });

  if (!isalready) {
    return res.status(404).json({
      message: "No voyage found with id",
    });
  }

  const check_container = await Container.findOne({ container_number });

  if (check_container) {
    return res.status(409).json({
      message: "A container with number C001 already exists",
    });
  }

  if (isalready.status != "PLANNED") {
    return res.status(409).json({
      message: "Voyage V001 has already sailed, containers cannot be added",
    });
  }

  //   const Voyage = await Voyage.findOne({ _id: id }).populate("Ship");

  console.log(Voyage);

  console.log("check Pass");

  const data = (await Container.create(container));

  console.log(data);
  res.status(201).json({
    message: "Container Added Sucessfully",
    data: {
        
      container,
    },
  });
});

module.exports = router;

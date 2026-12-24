const mongoose = require("mongoose");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// POST /api/registrations
exports.registerStudent = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body || {};

    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }
    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ message: "Invalid event id" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Selected event does not exist" });

    const count = await Registration.countDocuments({ eventId });
    if (count >= event.maxParticipants) {
      return res.status(400).json({ message: "Event is full" });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });
    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Student already registered for this event" });
    }
    res.status(400).json({ message: error.message });
  }
};

// GET /api/registrations
exports.getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

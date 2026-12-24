const express = require("express");
const { addEvent, getEvents, deleteEvent } = require("../controllers/event.controller");

const router = express.Router();

router.post("/", addEvent);
router.get("/", getEvents);
router.delete("/:id", deleteEvent);

module.exports = router;

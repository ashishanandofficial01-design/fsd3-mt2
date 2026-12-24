const express = require("express");
const { registerStudent, getRegistrations } = require("../controllers/registration.controller");

const router = express.Router();

router.post("/", registerStudent);
router.get("/", getRegistrations);

module.exports = router;

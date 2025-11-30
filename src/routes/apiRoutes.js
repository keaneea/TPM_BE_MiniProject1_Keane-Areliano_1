const express = require("express");
const router = express.Router();
const { postSpending } = require("../controllers/apiController");
const { validateSpending } = require("../middlewares/validator");

router.post("/spend", validateSpending, postSpending);

module.exports = router;

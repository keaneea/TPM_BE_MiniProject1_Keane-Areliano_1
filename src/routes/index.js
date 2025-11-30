const express = require("express");
const router = express.Router();
const {
  getHomePage,
  getAddSpendingPage,
  getSummaryPage,
} = require("../controllers/apiController");

router.get("/", getHomePage);

router.get("/spend", getAddSpendingPage);

router.get("/summary", getSummaryPage);

module.exports = router;

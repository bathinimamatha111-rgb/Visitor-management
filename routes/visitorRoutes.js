const express = require("express");
const router = express.Router();

const {
    createVisitor,
    getallvisitors,
    searchVisitors,
    checkoutVisitor
} = require("../controller/visitorController");

// Register Visitor
router.post("/", createVisitor);

// Get All Visitors
router.get("/", getallvisitors);

// Search Visitors
router.get("/search", searchVisitors);

// Checkout Visitor
router.put("/:id/checkout", checkoutVisitor);

module.exports = router;
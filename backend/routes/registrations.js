
const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");

// Add student registration
router.post("/", async (req, res) => {
    try {
        const data = await Registration.create(req.body);
        res.status(201).json(data);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Student already registered for this event"
            });
        }
        res.status(400).json({ message: error.message });
    }
});

// Display all registrations
router.get("/", async (req, res) => {
    try {
        const filter = {};

        if (req.query.eventName) {
            filter.eventName = req.query.eventName;
        }

        const data = await Registration.find(filter);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Event-wise participant count
router.get("/counts", async (req, res) => {
    try {
        const counts = await Registration.aggregate([
            {
                $group: {
                    _id: "$eventName",
                    total: { $sum: 1 }
                }
            }
        ]);

        res.json(counts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update registration
router.put("/:id", async (req, res) => {
    try {
        const data = await Registration.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        res.json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete registration
router.delete("/:id", async (req, res) => {
    try {
        const data = await Registration.findByIdAndDelete(
            req.params.id
        );

        if (!data) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        res.json({ message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

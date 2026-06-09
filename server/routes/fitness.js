const express = require("express");
const router = express.Router();

// Mock fitness data
const mockFitnessData = {
  steps: 8123,
  heartRate: 72,
  timestamp: new Date().toISOString(),
};

// GET /api/fitness-data
router.get("/fitness-data", async (req, res) => {
  try {
    // TODO: Implement actual Google Fit API call here
    // For now, return mock data
    res.json(mockFitnessData);
  } catch (error) {
    console.error("Error fetching fitness data:", error);
    res.status(500).json({ error: "Failed to fetch fitness data" });
  }
});

module.exports = router;

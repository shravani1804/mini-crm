const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");
const authMiddleware = require("../middleware/authMiddleware");

console.log("Lead routes file loaded");

// 1️⃣ Create Lead
router.post("/", authMiddleware, async (req, res) => {
  try {
    const newLead = new Lead(req.body);
    await newLead.save();
    res.status(201).json(newLead);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 2️⃣ Get All Leads (Search + Filter)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { search, status } = req.query;

    let query = {};

    if (search) {
      const regex = new RegExp(search, "i");

      query.$or = [
        { name: regex },
        { email: regex }
      ];
    }

    if (status) {
      query.status = status;
    }

    const leads = await Lead.find(query).sort({ createdAt: -1 });

    res.json(leads);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3️⃣ Update Lead Status
router.put("/:id/status", authMiddleware, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    lead.status = req.body.status;

    lead.activities.push({
      type: "STATUS_CHANGED",
      message: `Status changed to ${req.body.status}`
    });

    await lead.save();

    res.json(lead);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 4️⃣ Add Note to Lead
router.post("/:id/notes", authMiddleware, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    lead.notes.push({
      text: req.body.text
    });

    lead.activities.push({
      type: "NOTE_ADDED",
      message: req.body.text
    });

    await lead.save();

    res.json(lead);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 5️⃣ Delete Lead
router.delete("/:id", authMiddleware, async (req, res) => {
  try {

    await Lead.findByIdAndDelete(req.params.id);

    res.json({ message: "Lead deleted successfully" });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 6️⃣ Edit Lead
router.put("/:id", authMiddleware, async (req, res) => {
  try {

    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedLead);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 7️⃣ Analytics
router.get("/analytics", authMiddleware, async (req, res) => {
  try {

    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: "New" });
    const contacted = await Lead.countDocuments({ status: "Contacted" });
    const converted = await Lead.countDocuments({ status: "Converted" });
    const rejected = await Lead.countDocuments({ status: "Rejected" });
    const notInterested = await Lead.countDocuments({ status: "Not Interested" });

    const conversionRate = totalLeads > 0
      ? ((converted / totalLeads) * 100).toFixed(2) + "%"
      : "0%";

    res.json({
      totalLeads,
      newLeads,
      contacted,
      converted,
      rejected,
      notInterested,
      conversionRate
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
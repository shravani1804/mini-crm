const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const activitySchema = new mongoose.Schema({
  type: { type: String },
  message: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  source: String,
  status: {
    type: String,
    enum: ["New", "Contacted", "Converted", "Rejected", "Not Interested"],
    default: "New"
  },
  notes: [noteSchema],
  activities: [activitySchema]
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);
const express = require("express");
const Task = require("../models/task");

const router = express.Router();

// POST /add → add new task
router.post("/add", async (req, res) => {
  try {
    const newTask = new Task({
      title: req.body.title,
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /tasks → fetch all tasks
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark task as done
router.put("/task/:id", async (req, res) => {
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    { completed: req.body.completed },
    { new: true }
  );
  res.json(updatedTask);
});

// Delete task
router.delete("/task/:id", async (req, res) => {
  console.log("🔥 DELETE route HIT with ID:", req.params.id);
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
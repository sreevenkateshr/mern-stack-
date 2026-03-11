const mongoose = require("mongoose");
const taskModel = require("../models/Taskmodel");

//To create A Task Post
const createTask = async (req, res) => {
  const { title, description } = req.body;

  try {
    const task = await taskModel.create({ title, description });
    res.status(200).json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

//to get all tasks - GET
const getTasks = async (req, res) => {
  try {
    const tasks = await taskModel.find({});
    res.status(200).json(tasks);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// to get a single task - GET
const singleTask = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Task not found" });
  }
  try {
    const singleTask = await taskModel.findById(id);
    res.status(200).json(singleTask);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

//to update the task - PATCH

const updateTask = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Task not found" });
  }

  try {
    // Correctly spread req.body to update the fields
    const task = await taskModel.findOneAndUpdate(
      { _id: id },
      { ...req.body }, 
      { new: true } // This returns the UPDATED version of the task
    );

    if (!task) {
      return res.status(404).json({ error: "No such task" });
    }

    res.status(200).json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

//to delete the task - delete
const deleteTask = async (req, res) => {
 const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Task not found" });
  }
  try {
  const task = await taskModel.findByIdAndDelete(id);
  res.status(200).json(task)
  }catch (e) {
    res.status(400).json({ error: "Task not found" });
  }

}

module.exports = { createTask, getTasks, singleTask, updateTask, deleteTask };

const express = require("express");

const router = express.Router();

const { createTask, getTasks, singleTask, updateTask, deleteTask  } = require("../controllers/Taskcontroller");

router.post("/", createTask);
router.get("/", getTasks);
router.get("/:id", singleTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);


module.exports = router;

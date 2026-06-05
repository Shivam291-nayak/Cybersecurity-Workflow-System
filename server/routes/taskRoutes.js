const express = require("express");

const router = express.Router();

const {
    createTask,
    getAllTasks,
    acceptTask,
    rejectTask,
    completeTask,
    deleteTask
} = require("../controllers/taskController");

router.post("/create", createTask);

router.get("/", getAllTasks);

router.post("/accept/:id", acceptTask);

router.post("/reject/:id", rejectTask);

router.post("/complete/:id", completeTask);

router.delete("/delete/:id", deleteTask);

module.exports = router;
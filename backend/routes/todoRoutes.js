const express = require("express");
const router = express.Router();
const {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  updateTodoStatus
} = require("../controllers/todoController");

const protect = require("../middleware/authMiddleware");

router.get("/", protect, getTodos);
router.post("/", protect, createTodo);
router.patch("/:id/status", protect, updateTodoStatus);
router.put("/:id", protect, updateTodo);
router.delete("/:id", protect, deleteTodo);

module.exports = router;
const Todo = require("../models/Todo");

// Get all todos
exports.getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user });
  res.json(todos);
};

// Add todo
exports.createTodo = async (req, res) => {
  const { title } = req.body;

  const todo = await Todo.create({
    user: req.user,
    title
  });

  res.json(todo);
};

// Update todo
exports.updateTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  if (todo.user.toString() !== req.user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const updated = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
};


// Update todo status (complete / incomplete)
exports.updateTodoStatus = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    if (todo.user.toString() !== req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // ✅ Only set to true
    if (!todo.completed) {
      todo.completed = true;
      await todo.save();
    }

    res.json(todo);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Delete todo
exports.deleteTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  if (todo.user.toString() !== req.user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await todo.deleteOne();
  res.json({ message: "Todo removed" });
};
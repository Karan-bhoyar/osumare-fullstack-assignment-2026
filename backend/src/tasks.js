const router = require("express").Router();
const { tasks, createTask } = require("./store");
const { requireAuth } = require("./middleware");

function validate(body, partial = false) {
  const errors = [];
  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) errors.push("title is required and must be a non-empty string");
    else if (body.title.trim().length > 120) errors.push("title must be 120 characters or fewer");
  }
  if (!partial || body.description !== undefined) {
    if (typeof body.description !== "string" || !body.description.trim()) errors.push("description is required and must be a non-empty string");
    else if (body.description.trim().length > 1000) errors.push("description must be 1000 characters or fewer");
  }
  if (body.completed !== undefined && typeof body.completed !== "boolean") errors.push("completed must be boolean");
  return errors;
}

// GET /tasks?page=1&limit=10&sortBy=createdAt&order=desc&completed=true&search=call
router.get("/", (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
  const sortBy = ["createdAt", "updatedAt", "title"].includes(req.query.sortBy) ? req.query.sortBy : "createdAt";
  const order = req.query.order === "asc" ? 1 : -1;
  let result = [...tasks];
  if (req.query.completed === "true" || req.query.completed === "false") result = result.filter(t => t.completed === (req.query.completed === "true"));
  if (req.query.search) {
    const q = String(req.query.search).toLowerCase();
    result = result.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  }
  result.sort((a, b) => String(a[sortBy]).localeCompare(String(b[sortBy])) * order);
  const total = result.length;
  const data = result.slice((page - 1) * limit, page * limit);
  res.json({ success: true, data, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) }, filters: { completed: req.query.completed || null, search: req.query.search || null }, sorting: { sortBy, order: req.query.order || "desc" } });
});

router.get("/:id", (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ success: false, message: "Task not found" });
  res.json({ success: true, data: task });
});

router.post("/", requireAuth, (req, res) => {
  const errors = validate(req.body || {});
  if (errors.length) return res.status(400).json({ success: false, errors });
  const task = createTask(req.body);
  res.status(201).json({ success: true, message: "Task created", data: task });
});

router.put("/:id", requireAuth, (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ success: false, message: "Task not found" });
  const errors = validate(req.body || {});
  if (errors.length) return res.status(400).json({ success: false, errors });
  task.title = req.body.title.trim();
  task.description = req.body.description.trim();
  if (req.body.completed !== undefined) task.completed = req.body.completed;
  task.updatedAt = new Date().toISOString();
  res.json({ success: true, message: "Task updated", data: task });
});

router.delete("/:id", requireAuth, (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Task not found" });
  const [deleted] = tasks.splice(index, 1);
  res.json({ success: true, message: "Task deleted", data: deleted });
});
module.exports = router;

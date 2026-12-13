// In-memory storage: data resets whenever the server restarts.
const tasks = [];
let nextId = 1;
function createTask({ title, description, completed = false }) {
  const now = new Date().toISOString();
  const task = { id: String(nextId++), title: title.trim(), description: description.trim(), completed: Boolean(completed), createdAt: now, updatedAt: now };
  tasks.push(task);
  return task;
}
module.exports = { tasks, createTask };

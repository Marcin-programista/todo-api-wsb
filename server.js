const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'tasks.json');

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper functions to work with tasks.json
async function readTasks() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    if (!data.trim()) {
      return [];
    }
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.writeFile(DATA_FILE, '[]', 'utf-8');
      return [];
    }
    throw err;
  }
}

async function writeTasks(tasks) {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

// GET /health – status API
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// GET /tasks – list all tasks from JSON file
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await readTasks();
    res.json(tasks);
  } catch (err) {
    console.error('Error reading tasks:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /tasks – create new task
app.post('/tasks', async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        error: 'Title is required and must be a non-empty string'
      });
    }

    const tasks = await readTasks();
    const maxId = tasks.reduce((max, task) => (task.id > max ? task.id : max), 0);

    const newTask = {
      id: maxId + 1,
      title: title.trim(),
      description: typeof description === 'string' ? description.trim() : '',
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    await writeTasks(tasks);

    res.status(201).json(newTask);
  } catch (err) {
    console.error('Error creating task:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /tasks/:id – update existing task
app.put('/tasks/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid task id' });
    }

    const tasks = await readTasks();
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Task not found', id });
    }

    const task = tasks[idx];
    const { title, description, completed } = req.body;

    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
          error: 'Title must be a non-empty string when provided'
        });
      }
      task.title = title.trim();
    }

    if (description !== undefined) {
      if (typeof description !== 'string') {
        return res.status(400).json({
          error: 'Description must be a string when provided'
        });
      }
      task.description = description.trim();
    }

    if (completed !== undefined) {
      if (typeof completed !== 'boolean') {
        return res.status(400).json({
          error: 'Completed must be a boolean when provided'
        });
      }
      task.completed = completed;
    }

    task.updatedAt = new Date().toISOString();
    tasks[idx] = task;
    await writeTasks(tasks);

    res.json(task);
  } catch (err) {
    console.error('Error updating task:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`TODO API running on http://localhost:${PORT}`);
});

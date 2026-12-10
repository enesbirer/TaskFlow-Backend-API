const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

const readTasks = async () => {
  try {
    const content = await fs.readFile(DATA_FILE, 'utf8');
    if (!content.trim()) {
      return [];
    }
    return JSON.parse(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
};

const writeTasks = async (tasks) => {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf8');
};

const getAllTasks = async () => {
  return await readTasks();
};

const getTaskById = async (id) => {
  const tasks = await readTasks();
  return tasks.find((task) => task.id === id) || null;
};

const createTask = async (taskData) => {
  const tasks = await readTasks();
  const now = new Date().toISOString();

  const newTask = {
    id: crypto.randomUUID(),
    title: taskData.title.trim(),
    description: taskData.description !== undefined ? String(taskData.description).trim() : '',
    status: taskData.status || 'pending',
    priority: taskData.priority || 'medium',
    assignee: taskData.assignee !== undefined ? String(taskData.assignee).trim() : '',
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  await writeTasks(tasks);
  return newTask;
};

const updateTask = async (id, taskData) => {
  const tasks = await readTasks();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  const existingTask = tasks[index];
  const updatedTask = {
    ...existingTask,
    title: taskData.title !== undefined ? taskData.title.trim() : existingTask.title,
    description:
      taskData.description !== undefined ? String(taskData.description).trim() : existingTask.description,
    status: taskData.status !== undefined ? taskData.status : existingTask.status,
    priority: taskData.priority !== undefined ? taskData.priority : existingTask.priority,
    assignee: taskData.assignee !== undefined ? String(taskData.assignee).trim() : existingTask.assignee,
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updatedTask;
  await writeTasks(tasks);
  return updatedTask;
};

const deleteTask = async (id) => {
  const tasks = await readTasks();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  const [deletedTask] = tasks.splice(index, 1);
  await writeTasks(tasks);
  return deletedTask;
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};

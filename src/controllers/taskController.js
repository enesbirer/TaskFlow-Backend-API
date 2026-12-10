const taskService = require('../services/taskService');

const VALID_STATUSES = ['pending', 'in_progress', 'completed'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

const validateStatusAndPriority = ({ status, priority }) => {
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return 'Geçersiz durum değeri. Geçerli seçenekler: pending, in_progress, completed.';
  }
  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return 'Geçersiz öncelik değeri. Geçerli seçenekler: low, medium, high.';
  }
  return null;
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, assignee } = req.body || {};

    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ message: 'Görev başlığı (title) zorunludur.' });
    }

    const validationError = validateStatusAndPriority({ status, priority });
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const newTask = await taskService.createTask({
      title,
      description,
      status,
      priority,
      assignee,
    });

    return res.status(201).json(newTask);
  } catch (error) {
    return next(error);
  }
};

const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await taskService.getAllTasks();
    return res.status(200).json(tasks);
  } catch (error) {
    return next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Görev bulunamadı.' });
    }

    return res.status(200).json(task);
  } catch (error) {
    return next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, assignee } = req.body || {};

    if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
      return res.status(400).json({ message: 'Görev başlığı (title) boş olamaz.' });
    }

    const validationError = validateStatusAndPriority({ status, priority });
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const updatedTask = await taskService.updateTask(req.params.id, {
      title,
      description,
      status,
      priority,
      assignee,
    });

    if (!updatedTask) {
      return res.status(404).json({ message: 'Güncellenecek görev bulunamadı.' });
    }

    return res.status(200).json(updatedTask);
  } catch (error) {
    return next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const deletedTask = await taskService.deleteTask(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: 'Silinecek görev bulunamadı.' });
    }

    return res.status(200).json({
      message: 'Görev başarıyla silindi.',
      task: deletedTask,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};

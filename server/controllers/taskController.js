const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');
const { taskSchema } = require('../utils/validation');

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
    const tasks = await Task.find({ userId: req.user._id }).sort({ order: 1 });
    res.json(tasks);
});

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
    const { error } = taskSchema.validate(req.body);
    if (error) {
        res.status(400);
        throw new Error(error.details[0].message);
    }

    const { title, description, status, priority, deadline } = req.body;

    // Get the highest order to append to the end
    const highestOrderTask = await Task.findOne({ userId: req.user._id }).sort('-order');
    const order = highestOrderTask ? highestOrderTask.order + 1 : 0;

    const task = await Task.create({
        userId: req.user._id,
        title,
        description,
        status,
        priority,
        deadline,
        order,
    });

    res.status(201).json(task);
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        res.status(404);
        throw new Error('Task not found');
    }

    if (task.userId.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('User not authorized');
    }

    const { title, description, status, priority, deadline, order } = req.body;

    task.title = title || task.title;
    task.description = description !== undefined ? description : task.description;
    task.status = status || task.status;
    task.priority = priority || task.priority;
    task.deadline = deadline !== undefined ? deadline : task.deadline;
    task.order = order !== undefined ? order : task.order;

    const updatedTask = await task.save();
    res.json(updatedTask);
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        res.status(404);
        throw new Error('Task not found');
    }

    if (task.userId.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await task.deleteOne();
    res.json({ message: 'Task removed' });
});

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};

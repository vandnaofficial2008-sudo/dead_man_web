const taskModel = require('../models/choiseModel');

async function updateDone(req, res) {
    try {
        const taskId = req.params._id;
        const userId = req.user._id;

        const updatedTask = await taskModel.findOneAndUpdate(
            {
                _id: taskId,
                userId: userId,
                status: "pending"
            },
            {
                $set: { status: "completed" }
            },
            { new: true }
        );

        if (!updatedTask) {
            return res.status(400).json({
                message: "Task not found, already completed, or deadline has already passed!"
            });
        }

        return res.status(200).json({
            message: "Task marked as completed! Penalty cancelled.",
            task: updatedTask
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to update task",
            error: error.message
        });
    }
}

module.exports = { updateDone };

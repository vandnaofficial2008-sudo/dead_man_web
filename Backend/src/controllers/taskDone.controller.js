const taskModel = require('../models/choiseModel');
const { sendCompletionProof } = require('../utils/send_trigger');

async function updateDone(req, res) {
    try {
        const { proofText, proofLink } = req.body;

        if (!proofText || proofText.trim().length < 10) {
            return res.status(400).json({
                message: "Please write at least 10 characters explaining what you did!"
            });
        }

        const taskId = req.params._id;
        const userId = req.user.id;

        const updatedTask = await taskModel.findOneAndUpdate(
            {
                _id: taskId,
                userId: userId,
                status: "pending"
            },
            {
                $set: { status: "completed", 
                proofText: proofText.trim(),
                proofLink: proofLink?.trim() || "" }
            },
            { new: true }
        );

        if (!updatedTask) {
            return res.status(400).json({
                message: "Task not found, already completed, or deadline has already passed!"
            });
        }

        await sendCompletionProof(updatedTask, proofText.trim(), proofLink?.trim());

        return res.status(200).json({
            message: "Proof sent to your channel & task completed!",
            task: updatedTask
        });

    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Failed to update task",
            error: error.message
        });
    }
}

module.exports = { updateDone };

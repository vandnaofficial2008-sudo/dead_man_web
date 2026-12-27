const taskModel = require("../models/choiseModel.js")

async function getTasks(req, res)
{
    const tasks = await taskModel.find({userId : req.user._id}).sort({_id : -1})
    if(!tasks)
    {
        return res.status(404).json({
            message : "No tasks found..."
        })
    }
    return res.status(200).json({
        message : "Tasks fetched successfully...",
        tasks : tasks
    })
}

module.exports = getTasks
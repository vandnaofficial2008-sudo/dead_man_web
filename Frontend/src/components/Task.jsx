import React, { useState } from 'react'

const TaskCard = ({ task, onComplete }) => {
    const [showProofForm, setShowProofForm] = useState(false)
    const [proofText, setProofText] = useState("")
    const [proofLink, setProofLink] = useState("")
    const [isUpdating, setIsUpdating] = useState(false)

    async function handleConfirmDone(e) {
        e.preventDefault()
        setIsUpdating(true)
        await onComplete(task._id, { proofText, proofLink })
        setIsUpdating(false)
    }

    return (
        <div className="task-item">
            <div className="task-item-top">
                <h3 className="task-item-title">{task.task}</h3>
                <span className={`task-status status-${task.status}`}>
                    {task.status}
                </span>
            </div>

            <div className="task-item-meta">
                <span>📅 {task.send_on_date.split('T')[0]}</span>
                <span>⏱️ {task.send_at_time}</span>
                <span>⚡ {task.penalty_type}</span>
            </div>

            {task.status === "pending" && !showProofForm && (
                <button onClick={() => setShowProofForm(true)} className="done-btn">
                    Mark Done
                </button>
            )}

            {task.status === "pending" && showProofForm && (
                <form
                    onSubmit={handleConfirmDone}
                    className="input-group"
                    style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.4rem" }}
                >
                    <input
                        type="text"
                        value={proofText}
                        onChange={(e) => setProofText(e.target.value)}
                        placeholder="What did you do? (min 10 chars)"
                        minLength={10}
                        required
                    />
                    <input
                        type="url"
                        value={proofLink}
                        onChange={(e) => setProofLink(e.target.value)}
                        placeholder="Proof link (optional)"
                    />
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button type="submit" disabled={isUpdating} className="done-btn">
                            {isUpdating ? "Sending Proof..." : "Send Proof & Complete"}
                        </button>
                        <button type="button" onClick={() => setShowProofForm(false)} className="logout-btn">
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    )
}

export default TaskCard



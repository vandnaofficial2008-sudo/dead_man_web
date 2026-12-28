import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PENALTY_OPTIONS = [
    { label: "Telegram", value: "Telegram Message", icon: "✈️" },
    { label: "Gmail", value: "Send Email", icon: "📧" },
    { label: "Discord", value: "Discord Message", icon: "💬" }
];

const AddTask = ({setUser, user}) => {
    const navigate = useNavigate()

    const [isLoading, setIsLoading] = useState(false);
    const [respMsg, setRespMsg] = useState("");
    const [isError, setIsError] = useState(false);

    function handleChange(e) {
        setRespMsg("");
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    function selectPenalty(penaltyValue) {
        setRespMsg("");
        setFormData((prev) => ({ ...prev, penalty_type: penaltyValue }));
    }

    const [formData, setFormData] = useState(() => {
        const saved = sessionStorage.getItem("pendingTaskForm")
        if (saved) {
            sessionStorage.removeItem("pendingTaskForm")
            return JSON.parse(saved)
        }
        return {
            task: "",
            send_on_date: "",
            send_at_time: "",
            penalty_type: "",
            discordChannelId: "",
            receiver_email: ""
        }
    })

    function handleDiscordRedirect() {
        sessionStorage.setItem("pendingTaskForm", JSON.stringify(formData))
        window.location.href = `${import.meta.env.VITE_API_URL}/api/discord/connect`
    }

    async function handleTelegramSync() {
        try {
            const resp = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/telegram/sync`,
                { withCredentials: true }
            )
            const chatTitle = resp.data?.telegram?.chatTitle || "Telegram group";
            setRespMsg(`✓ Your group "${chatTitle}" is synced!`)
        } catch (err) {
            setRespMsg(err.response?.data?.message || "Send a message in your Telegram group first, then click Sync.")
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!formData.penalty_type) {
            setIsError(true);
            setRespMsg("Please select a penalty channel first.");
            return;
        }

        setIsLoading(true);
        setRespMsg("");
        setIsError(false);

        try {
            const resp = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/task/createTask`,formData,{ withCredentials: true });
            setIsError(false);
            setRespMsg(resp.data.message);
            setFormData({
                task: "",
                send_on_date: "",
                send_at_time: "",
                penalty_type: ""
            });
        } 
        catch (err) {
            setIsError(true);
            if (err.response) {
                setRespMsg(err.response.data?.message || "Failed to create task...");
                console.log(err.response);
            } else {
                setRespMsg("Server error...");
                console.log(err);
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="task-wrapper">
            <div className="task-card">
                <div className="task-header">
                    <div className="status-badge">
                        <span className="pulse-dot" />
                        Arm New Timer
                    </div>
                    <button onClick={() => navigate('/')} className="back-btn">
                        Go back
                    </button>
                    <h1 className="task-title">
                        Set Your <span>Stakes</span>
                    </h1>
                    <p className="task-subtitle">
                        Finish before the deadline, or the consequence fires automatically.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <label htmlFor="task">Task Objective</label>
                        <input
                            id="task"
                            name="task"
                            value={formData.task}
                            onChange={handleChange}
                            type="text"
                            required
                            placeholder="What's your task?"
                        />
                    </div>

                    <div className="datetime-row">
                        <div className="input-group">
                            <label htmlFor="send_on_date">Deadline Date</label>
                            <input
                                id="send_on_date"
                                name="send_on_date"
                                value={formData.send_on_date}
                                onChange={handleChange}
                                type="date"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="send_at_time">Deadline Time</label>
                            <input
                                id="send_at_time"
                                name="send_at_time"
                                value={formData.send_at_time}
                                onChange={handleChange}
                                type="time"
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Consequence Channel</label>
                        <div className="penalty-grid">
                            {PENALTY_OPTIONS.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => selectPenalty(option.value)}
                                    className={`penalty-option ${
                                        formData.penalty_type === option.value ? "active" : ""
                                    }`}
                                >
                                    <div>{option.icon}</div>
                                    <div style={{ marginTop: "4px" }}>{option.label}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {formData.penalty_type === "Discord Message" && (
                        <button
                            type="button"
                            onClick={handleDiscordRedirect}
                            className="logout-btn"
                        >
                            Select Discord Server & Channel →
                        </button>
                    )}

                    {formData.penalty_type === "Telegram Message" && (
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                            <a
                                href={`https://telegram.me/VR_tele_bot?startgroup=${user?.id || "true"}`}
                                target="_blank"
                                rel="noreferrer"
                                className="logout-btn"
                                style={{ textAlign: "center", textDecoration: "none", flex: 1 }}
                            >
                                1. Open Telegram →
                            </a>
                            <button
                                type="button"
                                onClick={handleTelegramSync}
                                className="logout-btn">
                                2. Sync Group
                            </button>
                        </div>
                    )}

                    {formData.penalty_type === "Send Email" && (
                        <div style={{"display" : "flex", "flex-direction" : "column"}}>
                            <input className="logout-btn" name='receiver_mail' value={formData.receiver_mail} onChange={handleChange} type='text' placeholder='To whom you wanna send this?'/>
                            <input className="logout-btn" name='content' value={formData.content} onChange={handleChange} type='text' placeholder='Penalty message...'/>
                        </div>
                    )}

                    <button type="submit" disabled={isLoading} className="login-btn">
                        {isLoading ? "Arming Timer..." : "Arm Penalty Timer"}
                    </button>

                    {respMsg && (
                        <div className={`resp-banner ${isError ? "resp-error" : "resp-success"}`}>
                            {respMsg}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default AddTask;


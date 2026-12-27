import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TaskCard from '../components/Task.jsx'
import axios from 'axios'

const MainPage = ({ setUser, user }) => {
  const [taskList, setTaskList] = useState([])
  const navigate = useNavigate()

  async function onComplete(taskId, proofData) {
    try {
      const resp = await axios.patch(
        `${import.meta.env.VITE_API_URL}/api/tasks/update/${taskId}`,proofData,{ withCredentials: true })
        // console.log(resp.data.message)

      setTaskList((prev) =>
        prev.map((item) =>
          item._id === taskId ? { ...item, status: "completed" } : item
        )
      )
    } 
    catch (err) {
      alert(err.response?.data?.message || "Could not complete task")
    }
  }

  async function handleLogout() {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/logout`, {}, { withCredentials: true })
    } 
    catch (err) {
      console.log(err)
    } 
    finally {
      if (setUser){ 
        setUser(null)
      }
      navigate('/login')
    }
  }

  useEffect(() => {
    async function getTasks() {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/tasks/fetch`, {withCredentials: true})
        setTaskList(res.data.tasks || [])
      } 
      catch (err) {
        console.log(err.response?.data || err)
      }
    }
    getTasks()
  })

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1 className="login-title">Your <span>Tasks</span></h1>
            <p className="login-subtitle">
              {user?.name ? `Welcome back, ${user.name}` : "Complete tasks before the timer runs out."}
            </p>
          </div>

          <div className="dashboard-actions">
            <button onClick={() => navigate('/task/create')} className="create-btn">
              + Create Task
            </button>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>

        <div className="task-list">
          {taskList.length === 0 ? (
            <p className="empty-msg">No tasks yet. Create one to get started.</p>
          ) : (
            taskList.map((item) => (
              <TaskCard key={item._id} task={item} onComplete={onComplete} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default MainPage

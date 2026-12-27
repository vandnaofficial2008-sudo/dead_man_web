import React, { useEffect, useState } from 'react'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import AddTask from './pages/AddTask.jsx'
import MainPage from './pages/MainPage.jsx'
import VerifiedPage from './pages/GoBack.jsx'
import axios from 'axios'

const App = () => {
    const[user, setUser] = useState(null)
    const[loading , setLoading] = useState(false)
    useEffect(()=>{
      async function check(){
        setLoading(true)
        try{
          const resp = await axios.get(`${import.meta.env.VITE_API_URL}/api/get/user`, {withCredentials : true, timeout:8000})
          setUser(resp.data.data)
        }
        catch(err)
        {
          if(err.response)
          {
            console.log(err.response)
          }
          else
          {
            console.log("Error connecting to server...")
          }
        }
        finally
        {
          setLoading(false)
        }
      }
      check()
    }, [])
    return (
      <Router>
        <Routes>
          <Route path='/' element={ loading ? "Loding page" : user ? <MainPage setUser={setUser} user={user}/> : <LoginPage setUser={setUser} user={user}/>}/>
          <Route path='/login' element={<LoginPage setUser={setUser}/>}/>
          <Route path='/task/create' element={ loading ? "Loding page" : user ? <AddTask setUser={setUser} user={user}/> : <LoginPage setUser={setUser}/>}/>
          <Route path='/main/path' element={ loading ? "Loding page" : user ? <MainPage setUser={setUser} user={user}/> : <LoginPage setUser={setUser}/>}/>
          <Route path='/verified' element={<VerifiedPage />} />
        </Routes>
      </Router>
    )
}

export default App

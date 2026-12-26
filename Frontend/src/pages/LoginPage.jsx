// import React from 'react'
// import { useState } from 'react'
// import axios from 'axios'

// const LoginPage = () => {
//     const[formData, setFormData] = useState({
//         name : "",
//         email : ""
//     })

//     function handleChange(e)
//     {
//         setRespMsg("")
//         const{name, value} = e.target
//         setFormData((prev)=>({...prev, [name] : value}))
//     }

//     const[respMsg, setRespMsg] = useState("")
//     const[isLoading, setIsLoading] = useState(false)

//     async function handleSubmit(e)
//     {
//         e.preventDefault()
//         setIsLoading(true)
//         try{
//             const resp = await axios.post('http://localhost:3000/api/auth/login', formData, {withCredentials : true})
//             setRespMsg(resp.data.message)
//         }
//         catch(err)
//         {
//             if(err.response)
//             {
//                 console.log(err.response)
//                 setRespMsg(err.response)
//             }
//             else
//             {
//                 console.log(err)
//                 setRespMsg("Server error...")
//             }
//         }
//         finally
//         {
//             setIsLoading(false)
//         }
//     }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input name='name' value={formData.name} type='text' onChange={handleChange} placeholder='Your Name'/>
//         <input name='email' value={formData.email} type='text' onChange={handleChange} placeholder = 'Enter your email'/>
//         <button type='submit' disabled={isLoading}>{isLoading ? "Logging In" : "Login"}</button>
//         <p>{respMsg}</p>
//       </form>
//     </div>
//   )
// }

// export default LoginPage

import React, { useState } from 'react';
import axios from 'axios';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

    const [respMsg, setRespMsg] = useState("");
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setIsLoading(true);
        setRespMsg("");
        setIsError(false);

        try {
            const resp = await axios.post(
                'http://localhost:3000/api/auth/login',
                formData,
                { withCredentials: true }
            );
            setRespMsg(resp.data.message);
            setIsError(false);
        } catch (err) {
            setIsError(true);
            if (err.response) {
                console.log(err.response);
                setRespMsg(err.response.data?.message || "Invalid credentials...");
            } else {
                console.log(err);
                setRespMsg("Server error...");
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="login-wrapper">
            <div className="login-card">
                <div className="login-header">
                    <div className="status-badge">
                        <span className="pulse-dot" />
                        Deadline Protocol
                    </div>
                    <h1 className="login-title">
                        Habit<span>Weird</span>
                    </h1>
                    <p className="login-subtitle">
                        Beat the clock, or face the consequence.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <label htmlFor="name">Your Name</label>
                        <input
                            id="name"
                            name="name"
                            value={formData.name}
                            type="text"
                            required
                            onChange={handleChange}
                            placeholder="Your Name"
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            name="email"
                            value={formData.email}
                            type="email"
                            required
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />
                    </div>

                    <button type="submit" disabled={isLoading} className="login-btn">
                        {isLoading ? "Logging In..." : "Login"}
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

export default LoginPage;


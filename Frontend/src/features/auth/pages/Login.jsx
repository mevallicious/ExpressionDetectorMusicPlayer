
import React,{ useEffect, useState } from 'react'
import "../styles/login.scss"
import FormGroup from '../components/FormGroup'
import {Link} from "react-router"
import { useAuth } from '../Hooks/useAuth'
import { useNavigate } from "react-router";


const Login = () => {

    const navigate =useNavigate()

    const {handleLogin,user} = useAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    async function handleSubmit(e){
        e.preventDefault()

        try {
            await handleLogin({ email, password })
        } catch (error) {
            console.error("Login failed:", error)
        }
    }

  return (
    <main className="login-page">
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <FormGroup 
                    value={email}
                    onChange={(e)=>{setEmail(e.target.value)}}
                    label="Email" 
                    placeholder="Enter your email" />
                <FormGroup 
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}
                    label="Password" 
                    placeholder="Enter your password" />
                <button className='button' type='submit'>Login</button>
                <p>Don't have an account? <Link to="/register">Register</Link></p>
            </form>
        </div>
    </main>
  )
}

export default Login
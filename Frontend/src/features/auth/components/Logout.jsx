import React from 'react'
import "../styles/logout.scss"
import { useAuth } from '../Hooks/useAuth'
import {useNavigate} from "react-router"

const Logout = () => {

    const {handleLogout} = useAuth()
    const navigate = useNavigate()

    async function handleLogOut(e){
        e.preventDefault()

        await handleLogout()
        navigate("/login")
    }

    return (
        <div className="logout-container">
            <button onClick={handleLogOut} className='button'>Logout</button>
        </div>
    )
}

export default Logout
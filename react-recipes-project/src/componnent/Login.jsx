import { useState, useContext } from 'react'
import { UserContext } from '../context/UserContext.jsx'


const Login = () => {
    const { setUser } = useContext(UserContext)

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    const saveUser = () => {
        if (!email.trim() | !name.trim()) {
            alert("שדות חובה");
            return;
        }
        setUser({ name, email })
        alert("התחברת בהצלחה!")
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>התחברות</h2>
                <div>
                    <label>שם:</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                    <label>מייל:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <button onClick={saveUser}>התחברות</button>
            </div>
        </div>
    )
}

export default Login

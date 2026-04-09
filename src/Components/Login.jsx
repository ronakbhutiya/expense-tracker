import React, { useEffect, useState } from 'react'
import '../Style/Login.css'
import { FaWallet } from "react-icons/fa";
import img from "../assets/img.webp"
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
const Login = () => {
    //onChange
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    //Error Handle
    const [errorName, setErrorName] = useState('')
    const [errorEmail, setErrorEmail] = useState('')
    const [errorPassword, setErrorPassword] = useState('')
    const [userGet, setUserGet] = useState(null)

    const nav = useNavigate()
    // -----------------------------------HANDLE SUBMIT----------------------------
    const handleSubmit = async (e) => {
        e.preventDefault()
        // Error Handle
        // Name Error
        if (!name) {
            setErrorName('Pls Enter Name')
        } else {
            setErrorName('')
        }
        // Email Error
        if (!email) {
            setErrorEmail('Pls Enter Email')
        } else {
            setErrorEmail('')
        }
        // Password  Error
        if (!password) {
            setErrorPassword('Pls Enter Password')
        } else {
            setErrorPassword('')
        }
        if (!name || !email || !password) return
        //User Data
        const form = { name, email, password, charDate: new Date().toDateString() }

        try {
            const response = await fetch('https://69730eb6b5f46f8b5825ff7c.mockapi.io/users')
            if (!response.ok) {
                toast.warning('fail')
            }
            const result = await response.json()


            const existingUser = result.find((user) => {
                return user.email == form.email && user.password == form.password
            })

            if (existingUser) {
                localStorage.setItem('loginData', JSON.stringify(existingUser))
                nav('/')
                 toast.success('login successfully')
                return
            }
            const sinupData = await fetch('https://69730eb6b5f46f8b5825ff7c.mockapi.io/users', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            })
            const newUser = await sinupData.json()

            localStorage.setItem("loginData", JSON.stringify(newUser))
            nav('/')
            toast.success('login successfuly')
        } catch (error) {
            toast.error('pls check details')

        }


    }
    return (
        <>
            <section className='login-container'>
                <div className='left-content'>
                    <div className='expense-tracker-img'>
                        <img src={img} alt="" />
                        <div>
                            <h1 className='header-left'>Personal Expense Tracker</h1>
                            <p className='text-left'>Track,manage & control  your daily expenses easily</p>
                        </div>
                    </div>
                </div>
                <div className='right-content'>
                    <div className='right-login-content'>
                        <div className='login-header'>
                            <FaWallet className='login-icon' />
                            <h1>Welcome Back</h1>
                        </div>
                        <h1 className='login-primary'>Login Now!</h1>
                        <form className='login-form' onSubmit={handleSubmit}>
                            <div className='input-box'>
                                <label htmlFor="">Name</label>
                                <input type="text" placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)} />
                                {!name && <><p className='error'>{errorName}</p></>}
                            </div>
                            <div className='input-box'>
                                <label htmlFor="">Email</label>
                                <input type="email" placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                                {!email && <><p className='error'>{errorEmail}</p></>}
                            </div>
                            <div className='input-box'>
                                <label htmlFor="">Password</label>
                                <input type="password" placeholder='Enter password' value={password} onChange={(e) => setPassword(e.target.value)} />
                                {!password && <><p className='error'>{errorPassword}</p></>}

                            </div>
                            <div className='btn-singIn'>
                                <button>SIGN IN</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login

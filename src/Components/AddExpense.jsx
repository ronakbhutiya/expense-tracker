import React, { useState } from 'react'
import '../Style/AddExpense.css'
import { API_URL } from '../ApiServices/ApiServices'
import { useNavigate, useNavigation } from 'react-router-dom'
import { toast } from 'react-toastify'
const AddExpense = () => {
    const [amount, setAmount] = useState('')
    const [description, setdescription] = useState('')
    const [date, setDate] = useState('')
    const [catagory, setCatagory] = useState('')
    const [errorNumber, setErrorNumber] = useState('')
    const [errorDate, setErrorDate] = useState('')
    const [errordescription, setErrordescription] = useState('')
    const [errorCatagory, setErrorCatagory] = useState('')
    const navigat = useNavigate()
    //handle submit
    const handleSubmit = async (e) => {
        if (!amount) {
            setErrorNumber('Pls Enter Number')
        } else {
            setErrorNumber('')
        }
        if (!description) {
            setErrordescription('pls Enter description')
        } else {
            setErrordescription('')
        }
        if (!date) {
            setErrorDate('pls Select Date')
        } else {
            setErrorDate('')
        }
        if (!catagory) {

            setErrorCatagory('pls Select Catagory')
        } else {

            setErrorCatagory('')
        }
        e.preventDefault()
        if (!amount || !description || !date || !catagory)   return 
        const form = { amount, description, date, catagory }
        try {
            await fetch(
                API_URL, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",

                },
                body: JSON.stringify(form)
            }
            )
            toast.success('Expense Add Succesfully')
        } catch (error) {
            toast.error('pls check Details')
            if(error)return
            console.log('ERROR', error);

        }
        setAmount('')
        setDate('')
        setCatagory('')
        setdescription('')
        navigat('/')

    }
    return (
        <>

            <section className='add-expense-section'>
                <form className='addExpense-form' onSubmit={handleSubmit}>
                    <h2 className='addExpense-heading'>Expense Form</h2>
                    <div className='add-input-box'>
                        <div className='input'>

                            <input type="number" placeholder='Enter amount' value={amount} onChange={(e) => setAmount(e.target.value)} />
                            {!amount && <><p className='error'>{errorNumber}</p></>}
                        </div>
                        <div className='input'>

                            <input type="text" placeholder='Enter description' value={description} onChange={(e) => setdescription(e.target.value)} />
                            {!description && <><p className='error'>{errordescription}</p></>}
                        </div>
                        <div className='input'>

                            <input type="date" onChange={(e) => setDate(e.target.value)} value={date} />
                            {!date && <><p className='error'>{errorDate}</p></>}
                        </div>
                        <div>
                            <p className='expense-catagory'>Catagory:</p>

                            <select name="" id="" className='add-expense-select' value={catagory} onChange={(e) => setCatagory(e.target.value)}>
                                <option value="">Select Catagory</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Travelling">Travelling</option>
                                <option value="Car Wash">Car Wash</option>
                                <option value="Bill">Bill</option>
                                <option value="Food ">Food</option>
                                <option value="Other ">Other</option>
                            </select>
                            {!catagory && <><p className='error'>{errorCatagory}</p></>}
                        </div>

                        <button className='add-expense-btn'>Add Expense</button>
                    </div>
                </form>
            </section>
        </>
    )
}

export default AddExpense

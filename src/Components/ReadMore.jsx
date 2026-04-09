import React, { useEffect, useState } from 'react'
import '../Style/ReadMore.css'
import { useNavigate, useParams } from 'react-router-dom'
import { API_URL } from "../ApiServices/ApiServices"
import { MdOutlineCurrencyRupee } from "react-icons/md";

import { toast } from 'react-toastify'
const ReadMore = () => {
    const [detail, setDetail] = useState(null)
    const { id } = useParams()
    const detailData = async () => {
        try {
            const response = await fetch(`${API_URL}/${id}`)
            const result = await response.json()
            setDetail(result)

        } catch (error) {
toast.error('Pls Check Details')
        }
    }
    useEffect(() => {
        detailData()

    }, [])
    const nav=useNavigate()
const backHome=()=>{
    nav('/')

}

    return (
        <>
            <main>


                <h3 className='detail-header'>Expense Details</h3>
                <section className='detail-container'>
                    <div className='detail-section'>


                        <div className='detail-content' >
                            <p className='detail-primary-header'>Amount :</p>
                            <p  style={{display:'flex',alignItems:'center'}}><MdOutlineCurrencyRupee/>  {detail?.amount}</p>
                        </div>
                        <div className='detail-content'>
                            <p className='detail-primary-header'>Description :</p>
                            <p>{detail?.description}</p>
                        </div>
                        <div className='detail-content'>
                            <p className='detail-primary-header'>Date :</p>
                            <p>{detail?.date}</p>
                        </div>
                        <div className='detail-content'>
                            <p className='detail-primary-header'>Category :</p>
                            <p>{detail?.catagory}</p>
                        </div>
                        <button className='back' onClick={backHome}>Back</button>
                    </div>
                </section>
            </main>
        </>
    )
}

export default ReadMore

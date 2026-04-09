import React from 'react'
import { Navigate } from 'react-router-dom'

const Auth = ({children}) => {
    var loginData=JSON.parse(localStorage.getItem('loginData'))
   
    
  return (
    <>
      {!loginData ? <Navigate to={'/login'} replace/>:loginData &&children}
    </>
  )
}

export default Auth

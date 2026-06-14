import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
   const [isLogin,setIsLogin] = useState(true)
   const[name,setName] = useState('')
   const [email,setEmail] = useState('')
   const [password,setPassword] = useState('')
   const navigate = useNavigate()
   const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      if(!isLogin){
           const res = await axios.post('http://localhost:3000/api/signup',{
            name,email,password
           })
           console.log(res.data)
           setName('')
           setEmail('')
           setPassword('')
           setIsLogin(true)
      }else{
        const res = await axios.post('http://localhost:3000/api/login',{
          email,password
        })
        localStorage.setItem('token',res.data.token)
        setEmail('')
        setPassword('')
        navigate('/')
      }
       
    }catch(err){
      console.log(err,'error on login')
    }

   }


  return (
    <>
    <button type='button' onClick={()=>setIsLogin(!isLogin) }>{isLogin?"Login":'Signup'}</button>
      <form onSubmit={handleSubmit}>
        <div>
            {!isLogin && (
             <input type="text" value={name}
        onChange={(e)=>setName(e.target.value)} 
        placeholder='name'/>
            )}
           <br />
           <input type="email" value={email}
           onChange={(e)=>setEmail(e.target.value)}
           placeholder='email' /> <br />
           <input type="password" value={password}
           onChange={(e)=>setPassword(e.target.value)} />
            
        </div>
        <button type='submit'>Submit</button>
      </form>
    </>
  )
}

export default Login
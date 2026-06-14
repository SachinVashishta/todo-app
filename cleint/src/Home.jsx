import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
const navigate = useNavigate()
const[title,setTitle] = useState('')
const[content,setContent] = useState('')
const [search , setSearch] = useState('')
const[featured,setFeatured] = useState(false)
const [todos,setTodo] =useState([])
const [isEditing,setIsEditing] = useState(null)

    useEffect(()=>{
        const token = localStorage.getItem('token')
        if(!token){
        navigate('/login')
        }else{
            fetchTodo()
        }
    },[])
    
useEffect(()=>{
    fetchTodo(search)
},[search])
    // useEffect(()=>{
    //     const delay = setTimeout(()=>{
    //         fetchTodo(search)
    //     },500)
    //     return ()=> clearTimeout(delay)
    // },[search])

const fetchTodo = async(searchQuery ='')=>{
    try{
        const token = localStorage.getItem('token')
        let url ='http://localhost:3000/api/gettodo'
        if(searchQuery){
            url += `?search=${searchQuery}`
        }

        const res = await axios.get(url,
            {headers:{ Authorization: `Bearer ${token}`}}
        )
        setTodo(res.data.todos)
    
    }catch(error){
        console.log(error,'error on get')
    }
}


const handleSubmit = async (e)=>{
    e.preventDefault();
    try{
         const token = localStorage.getItem('token')
        if(isEditing){
            const res = await axios.put(`http://localhost:3000/api/update/${isEditing}`,{
                title,content,featured
            },{headers:{Authorization:`Bearer ${token}`}})
            setFeatured(false)
            setContent('')
            setTitle('')
            setIsEditing(false)
            fetchTodo()
        }else{
            const res = await axios.post('http://localhost:3000/api/addtodo',{
                title,content,featured
            },{headers:{Authorization: `Bearer ${token}`}})
            setTitle('')
            setContent('')
            setFeatured(false)
            fetchTodo()
        }
    }catch(error){
        console.log(error),'error on posttodo in cleintside'
    }
}

const handleEdit =(t)=>{
    setIsEditing(t._id)
    setTitle(t.title)
    setContent(t.content)
    setFeatured(t.featured)
}

const handleDelete = async(id)=>{
    try{
        const token = localStorage.getItem('token')
         await axios.delete(`http://localhost:3000/api/delete/${id}`,
            {headers:{Authorization: `Bearer ${token}`}}
         )
            fetchTodo()
    }catch(error){
        console.log(error,'error on delete')
    }
}

const logout =()=>{
    localStorage.removeItem('token')
}

  return (
    <>
    <button onClick={logout}>Logout</button>
   <form onSubmit={handleSubmit}>
    <div>
        <input type="search" value={search}
        onChange={(e)=>setSearch(e.target.value)}
        placeholder='search..' />
        <br />
        <input type="text" value={title}
        onChange={(e)=>setTitle(e.target.value)} placeholder='title' /> <br />
        <input type="text" value={content} 
        onChange={(e)=>setContent(e.target.value)} /> <br />
        <input type="checkbox" checked={featured}
        onChange={(e)=>setFeatured(e.target.checked)} />
        <br />
        <button type='submit'>{isEditing?'Update':'Submit'}</button>
    </div>
   </form>
  <ul>
    {todos.map(t=>(
        <li key={t._id}>
            <h1>{t.title}</h1>
            <h2>{t.content}</h2>
            <h3>{t.featured?'yes':'no'}</h3>
             <button onClick={()=>handleEdit(t)}>edit</button>
             <button onClick={()=>handleDelete(t._id)}>Delete</button>
        </li>
    ))}
  </ul>



    </>
  )
}

export default Home
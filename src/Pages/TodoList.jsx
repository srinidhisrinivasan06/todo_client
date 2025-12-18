import React from 'react'
import './css/Todo.css'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';


const TodoList = () => {
    //todo operation
    const [todo,setTodo]=useState('')
    const [todoArray,setTodoArray]=useState([])   
 const [status,setStatus]=useState(false)
 console.log(todoArray)

 useEffect(() => {
   getTodo()
 }, [])
//create post 
const postTodo=async()=>{
    try{
        await axios.post("https://todo-server-ec2-90cm.onrender.com/csbs/addtodo",{todo})
        /*.then((response)=>
        {
            console.log(response.data);
        }
        )*/
    
        setTodo('')
        setStatus(true)
        getTodo()
        setTimeout(()=>setStatus(false),3000);
    }
    catch(err)
    {
        console.error(err);
    }
}
//read get
const getTodo=async()=>{
    await axios.get('https://todo-server-ec2-90cm.onrender.com/csbs/gettodo')
    .then((response)=>{
        setTodoArray(response.data)
    })
    .catch((err)=>{
        console.error(err);
    })
}

  return (
    
    <div className='todoList'>
     <h1>Todo</h1>
    <Box sx={{ width: 500, maxWidth: '100%' }} className='box'>
      <TextField fullWidth label="fullWidth" id="fullWidth" value={todo} onChange={(e)=>setTodo(e.target.value)} />
      <Button variant="contained" className='button' onClick={postTodo}>Add to Do</Button>
    
    </Box>
    {
        status && (
            <div style={{
                position:"fixed",
                top:"20px",
                right:"20px",
                zIndex:9999
            }}>
                 <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
      todo was successful.
    </Alert>
                </div>
        )
    }
   <div>
        <ul>
            {
                todoArray.map((res)=>(
                   <li key={res._id}><h3>{res.todo}</h3></li>
                ))
            }
        </ul>
    </div>

    </div>
  
  )
}

export default TodoList
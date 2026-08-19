import { useState } from "react";
import './App.css';

function App(){
  const[tasks,setTasks]=useState([]);
  const [newTask,setNewTask]=useState("");


function addTask(){
  if(newTask!==""){
    setTasks([...tasks,{text:newTask,completed:false}])
    setNewTask("")
  }
}
function togglecomplete(index){
  const updatedTasks=[...tasks]
  updatedTasks[index].completed=!updatedTasks[index].completed
  settasks(updatedTasks)
}
  function deleteTask(index){
  const updatedTasks=tasks.filter((task, i)=>i !== index)
  setTasks(updatedTasks)
}
return(
  <div className="container">
    <h1>To-Do List</h1>
  <div className="input-section">
    <input type="text" value={newTask}
    onChange={(e)=> setNewTask(e.target.value)} />
    <button onClick={addTask}>Add</button>
  </div>
  <ul>
  {tasks.map((task,index)=>(
    <li key ={index} className={task.completed?'completed':''}>
      <div className="task-content">
  <button className="check-btn" onClick={ (_ => togglecomplete(index))}>  
    {task.completed ? '✓' : 'O'}  </button>
    <span>{task.text}</span>
      </div>
      <button className="delete-btn" onClick={()=> deleteTask(index)}>X</button>
    </li>
  ))}
  </ul>
  </div>
);
}
export default App;

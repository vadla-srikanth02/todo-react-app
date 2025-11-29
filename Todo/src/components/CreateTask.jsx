import React from "react";
import "../styles/CreateTask.css"
import {useState} from "react";
import { MdDeleteOutline } from "react-icons/md";

const CreateTask=()=>{
  const [inputValue, setInputValue] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [checkboxState,setCheckboxState]=useState(false);
  const handleInputChange = (e) =>{
    setInputValue(e.target.value)
  }

  const handleClick = () =>{
    if (inputValue === "") {
        alert("Enter Valid Text");
        return;
    }
    let data = {
      text:inputValue,
      count:todoList.length,
      checkboxState:false
    }
    setTodoList([...todoList, data])
    setInputValue("");
    console.log("todoList", [...todoList, data]);
  }
  const handleChangeCheckbox = () =>{
    setCheckboxState(prev=>!prev)

  }
  const handleDelete = (id) =>{
    setTodoList(prevList=>prevList.filter(item=>item.count!==id));

  }

  return (
    <div>
      <h1 className="todos-heading">Todos</h1>
      <h1 className="create-task-heading">
          Create <span className="create-task-heading-subpart">Task</span>
      </h1>
      <input className="todo-user-input" placeholder="What needs to be done?" onChange={handleInputChange} value={inputValue}/>
      <button className="button" onClick={handleClick}>Add</button> 
      <h1 className="todo-items-heading">
        My<span className="todo-items-heading-subpart">Tasks</span>
      </h1>
        {todoList.map((i) =>(
          <div key={i.count} style={{display:"flex",alignItems: "center"}}>
            <input type="checkbox" checked={checkboxState} className="checkbox-input " onClick={handleChangeCheckbox}></input>
            <div className="label-container">
              <h1 className="label-text" style={{ textDecoration: checkboxState ? "line-through" : "none" }}>{i.text}</h1>
              <div className="delete-icon-container">
              <MdDeleteOutline className="delete-icon" onClick={()=>handleDelete(i.count)}/>
              </div>
            </div>        
          </div>
        ))}    
    </div>
  );
}

export default CreateTask;

import React, { useState, useEffect } from "react";
import "../styles/CreateTask.css";
import { MdDeleteOutline } from "react-icons/md";
import { FiPlus } from "react-icons/fi";

const CreateTask = () => {
  const [inputValue, setInputValue] = useState("");
  const [todoList, setTodoList] = useState([]);

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todoList'));
    if (storedTodos) {
      setTodoList(storedTodos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todoList', JSON.stringify(todoList));
  }, [todoList]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleClick = () => {
    if (inputValue.trim() === "") {
      alert("Please enter a valid task."); 
      return;
    }
    
    const newTodo = {
      id: Date.now(), 
      text: inputValue.trim(),
      isCompleted: false,
    };

    setTodoList([newTodo, ...todoList]);
    setInputValue("");
  };

  const handleToggle = (id) => {
    setTodoList(prevList => 
      prevList.map(item => 
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const handleDelete = (id) => {
    setTodoList(prevList => prevList.filter(item => item.id !== id));
  };

  return (
    <div className="app-background"> 
      <div className="modern-todo-container">
        <h1 className="modern-todos-heading">
          My <span className="accent-text">Tasks</span>
        </h1>

        <div className="input-section">
          <h2 className="create-task-heading">
            What's on your mind?
          </h2>
          <div className="input-group">
            <input 
              className="todo-user-input" 
              placeholder="e.g., Buy groceries, Learn React hooks..." 
              onChange={handleInputChange} 
              value={inputValue} 
              onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                      handleClick();
                  }
              }}
            />
            <button className="add-button" onClick={handleClick} aria-label="Add Task">
              <FiPlus className="add-icon" />
              Add
            </button>
          </div>
        </div>

        <h2 className="todo-items-heading">
          Your <span className="accent-text">Todos</span>
        </h2>
        
        <div className="todo-list-section">
          {todoList.length === 0 ? (
              <p className="no-tasks-message">
                Looks like you're all caught up! ✨ Add a new task above.
              </p>
          ) : (
              <div className="todo-items-wrapper">
                {todoList.map((i) => (
                    <div 
                        key={i.id} 
                        className="todo-item-card" 
                        data-completed={i.isCompleted} 
                    >
                      <div className="task-details-group">
                        <input 
                          type="checkbox" 
                          checked={i.isCompleted} 
                          className="checkbox-input" 
                          onChange={() => handleToggle(i.id)} 
                        />
                        <span className="label-text">{i.text}</span>
                      </div>
                      
                      <button className="delete-button" onClick={() => handleDelete(i.id)} aria-label="Delete Task">
                          <MdDeleteOutline className="delete-icon" />
                      </button>
                    </div>
                ))}
              </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateTask;
import React from 'react'
import { useState } from "react";
import Header from './components/Header'
import ToDoItem from './components/ToDoItem'
import ToDoList from './components/ToDoList'



function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  return (
    <div>
      <Header />
       <div>
          <input
            type="text"
            placeholder="Enter task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button>Add</button>
      </div>
      {/* <ToDoItem />
      <ToDoList /> */}
    </div>
  )
}

export default App
import React from 'react'
import { useState } from "react";
import Header from './components/Header'
import ToDoItem from './components/ToDoItem'
import ToDoList from './components/ToDoList'



function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
  if (input.trim() === "") return;

  const newTask = {
    id: Date.now(),
    text: input,
    completed: false,
  };

  setTasks([...tasks, newTask]);
  setInput("");
  };
  console.log(tasks);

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
          <button onClick={addTask}>Add</button>
      </div>
      <ToDoItem />
      <ToDoList tasks = {tasks} />
    </div>
  )
}

export default App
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
  
  
  const toggleComplete = (id) => {
  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
  };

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
      <ToDoList
          tasks={tasks}
          toggleComplete={toggleComplete}
        />
    </div>
  )
}

export default App
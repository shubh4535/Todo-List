import { useState } from "react";
import Header from "./components/Header";
import ToDoList from "./components/ToDoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Add Task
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

  // Toggle Complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };


  //Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };


  //Edit task
  const editTask = (id, newText) => {
  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, text: newText }
        : task
    )
  );
};

 return (
  <div className="app">
    <Header />

    <div className="input-section">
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
      deleteTask={deleteTask}
      editTask={editTask}
    />
  </div>
);
}

export default App;
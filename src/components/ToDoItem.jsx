function ToDoItem({ task, toggleComplete, deleteTask, editTask  }) {
  return (
    <div>
      <p
        onClick={() => toggleComplete(task.id)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {task.text}
      </p>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default ToDoItem;
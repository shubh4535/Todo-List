function ToDoItem({ task, toggleComplete }) {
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
    </div>
  );
}

export default ToDoItem;
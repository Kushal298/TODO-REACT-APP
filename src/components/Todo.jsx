import { useState, useEffect } from "react";

export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: newText } : task)),
    );
  };

  return (
    <div className="todo-container">
      <h1>📝 To-Do List</h1>

      <div>
        <form onSubmit={addTask} className="input-box">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter a task..."
          />
          <button>Add</button>
        </form>
      </div>

      <ul>
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            editTask={editTask}
          />
        ))}
      </ul>
    </div>
  );
}

function TodoItem({ task, deleteTask, toggleComplete, editTask }) {
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.text);

  return (
    <li className={task.completed ? "done" : ""}>
      {edit ? (
        <input value={text} onChange={(e) => setText(e.target.value)} />
      ) : (
        <span onClick={() => toggleComplete(task.id)}>{task.text}</span>
      )}

      <div className="btn-group">
        {edit ? (
          <button
            onClick={() => {
              editTask(task.id, text);
              setEdit(false);
            }}
          >
            Save
          </button>
        ) : (
          <button onClick={() => setEdit(true)}>Edit</button>
        )}

        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </li>
  );
}

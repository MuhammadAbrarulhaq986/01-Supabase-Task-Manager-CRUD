import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabase-client";

function App() {
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [tasks, setTasks] = useState([]);
  const [newDescription, setNewDescription] = useState("");

  const fatchTasks = async () => {
    const { error, data } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) {
      console.error("Error Reading task: ", error.message);
      return;
    }
    setTasks(data);
  };

  const deleteTask = async (e, id) => {
    e.preventDefault();
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) {
      console.error("Error deleting task: ", error.message);
      return;
    }
  };

  const updateTask = async (e, id) => {
    e.preventDefault();
    const { error } = await supabase
      .from("tasks")
      .update({ description: newDescription })
      .eq("id", id);
    if (error) {
      console.error("Error updating task: ", error.message);
      return;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase.from("tasks").insert(newTask).single();

    if (error) {
      console.error("Error Adding task: ", error.message);
      return;
    }
    setNewTask({ title: "", description: "" });
  };

  useEffect(() => {
    fatchTasks();
  }, []);
  console.log(tasks);

  return (
    <>
      <div className="app-container">
        <div className="task-card">
          <h2 className="app-title">Task Manager CRUD</h2>

          <form onSubmit={handleSubmit} className="task-form">
            <input
              onChange={(e) =>
                setNewTask((prev) => ({ ...prev, title: e.target.value }))
              }
              type="text"
              placeholder="Task Title"
              className="task-input"
            />
            <textarea
              onChange={(e) =>
                setNewTask((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="Task Description"
              className="task-textarea"
            />
            <button type="submit" className="btn-submit">
              Add Task
            </button>
          </form>

          <ul className="task-list">
            {tasks.map((task, key) => (
              <li key={key} className="task-item">
                <div className="task-content">
                  <h3 className="task-item-title">{task.title}</h3>
                  <p className="task-item-desc">{task.description}</p>
                  <textarea
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Updated description..."
                  />
                  <div className="task-actions">
                    <button
                      onClick={(e) => updateTask(e, task.id)}
                      className="btn-edit"
                    >
                      Edit
                    </button>

                    <button
                      onClick={(e) => deleteTask(e, task.id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;

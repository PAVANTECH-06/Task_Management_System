import React, { useEffect, useState } from "react";
import API from "../api";

const TaskPage = () => {
  // ✅ states
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({
    title: "",
    description: "",
    owner: ""
  });
  const [editId, setEditId] = useState(null);

  // 📥 fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.tasks || [];
      setTasks(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ➕ add task
  const addTask = async () => {
    if (!task.title || !task.description || !task.owner) {
      alert("Fill all fields");
      return;
    }

    try {
      await API.post("/tasks", task);
      setTask({ title: "", description: "", owner: "" });
      fetchTasks();
    } catch (err) {
      console.log(err.response);
    }
  };

  // ❌ delete task
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // ✏️ update task
  const updateTask = async (id) => {
    await API.put(`/tasks/${id}`, task);
    setEditId(null);
    setTask({ title: "", description: "", owner: "" });
    fetchTasks();
  };

  return (
    <div>
      <h1>Task Manager</h1>

      {/* INPUTS */}
      <input
        placeholder="Task Title"
        value={task.title}
        onChange={(e) =>
          setTask({ ...task, title: e.target.value })
        }
      />

      <input
        placeholder="Description"
        value={task.description}
        onChange={(e) =>
          setTask({ ...task, description: e.target.value })
        }
      />

      <input
        placeholder="Owner"
        value={task.owner}
        onChange={(e) =>
          setTask({ ...task, owner: e.target.value })
        }
      />

      <button onClick={addTask}>Add Task</button>

      {/* TASK LIST */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              background: "#f4f4f4",
              margin: "8px 0",
              padding: "10px",
              borderRadius: "6px"
            }}
          >
            {editId === t.id ? (
              <>
                <input
                  value={task.title}
                  onChange={(e) =>
                    setTask({ ...task, title: e.target.value })
                  }
                />

                <input
                  value={task.description}
                  onChange={(e) =>
                    setTask({ ...task, description: e.target.value })
                  }
                />

                <button onClick={() => updateTask(t.id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                <div>
                  <strong>{t.title}</strong> <br />
                  <small>{t.description}</small>
                </div>

                <button
                  onClick={() => {
                    setEditId(t.id);
                    setTask({
                      title: t.title,
                      description: t.description,
                      owner: t.owner
                    });
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(t.id)}
                  style={{ background: "red", color: "white" }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskPage;
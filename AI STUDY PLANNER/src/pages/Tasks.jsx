
import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import "../styles/Tasks.css";

function Tasks() {
  // Save tasks permanently in browser LocalStorage
  const [tasks, setTasks] = useLocalStorage("studyTasks", [
    {
      id: 1,
      title: "Complete React Assignment",
      subject: "Web Development",
      deadline: "2026-11-16",
      priority: "High",
      completed: false,
    },
    {
      id: 2,
      title: "Study JavaScript Functions",
      subject: "JavaScript",
      deadline: "2026-11-18",
      priority: "Medium",
      completed: false,
    },
    {
      id: 3,
      title: "Practice Database Queries",
      subject: "Database",
      deadline: "2026-11-20",
      priority: "Low",
      completed: true,
    },
  ]);

  // Normal React states for form inputs and filters
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");

  // Add new task
  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim() || !subject.trim() || !deadline) {
      alert("Please fill all fields!");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      subject: subject.trim(),
      deadline,
      priority,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);

    setTitle("");
    setSubject("");
    setDeadline("");
    setPriority("Medium");
  };

  // Complete or undo task
  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div className="tasks-page">

      <div className="tasks-header">
        <div>
          <h1>Tasks & Deadlines</h1>
          <p>Organize your work and achieve your study goals.</p>
        </div>
      </div>

      {/* Task Statistics */}
      <div className="task-stats">

        <div className="task-stat-card">
          <h3>{tasks.length}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="task-stat-card">
          <h3>{pendingCount}</h3>
          <p>Pending Tasks</p>
        </div>

        <div className="task-stat-card">
          <h3>{completedCount}</h3>
          <p>Completed Tasks</p>
        </div>

      </div>

      <div className="task-content">

        {/* Add Task Form */}
        <div className="add-task-card">
          <h2>Add New Task</h2>

          <form onSubmit={addTask}>

            <label>Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label>Subject</label>
            <input
              type="text"
              placeholder="Enter subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />

            <label>Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />

            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <button type="submit">
              + Add Task
            </button>

          </form>
        </div>

        {/* Task List */}
        <div className="task-list-card">

          <div className="task-list-header">
            <h2>My Tasks</h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {filteredTasks.length === 0 ? (
            <p className="no-tasks">
              No tasks found. Add a new task!
            </p>
          ) : (
            filteredTasks.map((task) => (

              <div
                className={`task-item ${
                  task.completed ? "task-done" : ""
                }`}
                key={task.id}
              >

                <div className="task-info">

                  <h3>{task.title}</h3>

                  <p>{task.subject}</p>

                  <span>
                    Deadline: {task.deadline}
                  </span>

                  <span
                    className={`priority ${task.priority.toLowerCase()}`}
                  >
                    {task.priority} Priority
                  </span>

                </div>

                <div className="task-actions">

                  <button
                    type="button"
                    className="complete-btn"
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default Tasks;

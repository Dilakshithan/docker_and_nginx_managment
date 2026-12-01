import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    // Fetch tasks from backend
    const fetchTasks = async () => {
        try {
            const response = await fetch("/api/tasks");
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add new task
    const addTask = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            const response = await fetch("/api/tasks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title })
            });

            if (!response.ok) {
                throw new Error("Failed to add task");
            }

            setTitle("");
            fetchTasks();
        } catch (error) {
            console.error("Error adding task:", error);
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            fetchTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    };

    // Update task status
    const toggleTask = async (task) => {
        try {
            const response = await fetch(`/api/tasks/${task.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    completed: !task.completed
                })
            });

            if (!response.ok) {
                throw new Error("Failed to update task");
            }

            fetchTasks();
        } catch (error) {
            console.error("Error updating task:", error);
        }
    };

    return (
        <div className="container">
            <h1>Task Manager</h1>
            <p>Manage your daily tasks</p>

            <form onSubmit={addTask}>
                <input
                    type="text"
                    placeholder="Enter a task..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button type="submit">Add Task</button>
            </form>

            <div className="task-list">
                {tasks.length === 0 ? (
                    <p>No tasks available. Add your first task!</p>
                ) : (
                    tasks.map((task) => (
                        <div className="task" key={task.id}>
                            <span
                                onClick={() => toggleTask(task)}
                                style={{
                                    textDecoration: task.completed ? "line-through" : "none",
                                    cursor: "pointer"
                                }}
                            >
                                {task.title}
                            </span>

                            <button onClick={() => deleteTask(task.id)}>
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default App;
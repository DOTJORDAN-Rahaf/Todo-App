import { useEffect, useState } from "react";

import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import TodoStats from "./components/TodoStats";

import {
  listenToTasks,
  addTask,
  editTask,
  toggleTaskStatus,
  removeTask,
} from "./services/todoService";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const unsubscribe = listenToTasks(
      (tasksData) => {
        setTasks(tasksData);
        setLoading(false);
      },
      (error) => {
        setErrorMessage(error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleAddTask = async (title) => {
    try {
      await addTask(title);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const handleEditTask = async (id, title) => {
    try {
      await editTask(id, title);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const handleToggleTask = async (id, completed) => {
    try {
      await toggleTaskStatus(id, completed);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await removeTask(id);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <main className="app">
      <section className="hero">
        <div>
          <span className="badge">Firebase Powered</span>

          <h1>Todo App</h1>

          <p>
            A simple and modern task manager built with React, Vite, and
            Firebase Firestore.
          </p>
        </div>

        <div className="hero-card">
          <p>Today&apos;s Overview</p>
          <h2>{tasks.length === 0 ? "No tasks yet" : `${tasks.length} tasks`}</h2>
        </div>
      </section>

      <section className="dashboard">
        <TodoStats total={tasks.length} completed={completedTasks} />

        <div className="task-panel">
          <div className="panel-header">
            <div>
              <h2>My Tasks</h2>
              <p>Add, edit, complete, and manage your tasks in real time.</p>
            </div>
          </div>

          <TodoForm onAddTask={handleAddTask} />

          {errorMessage && <div className="error-box">{errorMessage}</div>}

          {loading ? (
            <div className="empty-box">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="empty-box">
              <h3>No tasks yet</h3>
              <p>Add your first task and start organizing your day.</p>
            </div>
          ) : (
            <div className="todo-list">
              {tasks.map((task) => (
                <TodoItem
                  key={task.id}
                  task={task}
                  onEditTask={handleEditTask}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
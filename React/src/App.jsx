import { useState, useEffect } from "react"
import TaskList from "./components/TaskList"
import TaskInput from "./components/TaskInput"
import Header from "./components/Header"
import "./App.css"

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      color: "#f5f0e8",
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const editTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    )
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const changeColor = (id, color) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, color } : t))
    )
  }

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed))
  }

  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="app">
      <div className="app-container">
        <Header total={tasks.length} completed={completedCount} />
        <TaskInput onAdd={addTask} />
        <TaskList
          tasks={tasks}
          onDelete={deleteTask}
          onEdit={editTask}
          onToggle={toggleTask}
          onColorChange={changeColor}
        />
        {completedCount > 0 && (
          <button className="clear-btn" onClick={clearCompleted}>
            Limpar concluídas ({completedCount})
          </button>
        )}
      </div>
    </div>
  )
}

export default App
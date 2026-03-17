import { useState, useRef, useEffect } from "react"
import ColorPicker from "./ColorPicker"

function TaskItem({ task, onDelete, onEdit, onToggle, onColorChange }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.text)
  const [showColors, setShowColors] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSave = () => {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== task.text) onEdit(task.id, trimmed)
    else setEditValue(task.text)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave()
    if (e.key === "Escape") {
      setEditValue(task.text)
      setIsEditing(false)
    }
  }

  return (
    <div
      className={`task-item ${task.completed ? "completed" : ""}`}
      style={{ backgroundColor: task.color }}
    >
      <button
        className={`check-btn ${task.completed ? "checked" : ""}`}
        onClick={() => onToggle(task.id)}
        title="Marcar como concluída"
      >
        {task.completed ? "✓" : ""}
      </button>

      <div className="task-body">
        {isEditing ? (
          <input
            ref={inputRef}
            className="task-edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
          />
        ) : (
          <span
            className="task-text"
            onDoubleClick={() => !task.completed && setIsEditing(true)}
          >
            {task.text}
          </span>
        )}
      </div>

      <div className="task-actions">
        {!task.completed && (
          <button
            className="action-btn edit"
            onClick={() => setIsEditing(true)}
            title="Editar"
          >
            ✎
          </button>
        )}
        <div className="color-wrapper">
          <button
            className="action-btn color"
            onClick={() => setShowColors((v) => !v)}
            title="Cor"
            style={{ background: task.color, border: "2px solid rgba(0,0,0,0.2)" }}
          >
            ●
          </button>
          {showColors && (
            <ColorPicker
              current={task.color}
              onChange={(c) => {
                onColorChange(task.id, c)
                setShowColors(false)
              }}
              onClose={() => setShowColors(false)}
            />
          )}
        </div>
        <button
          className="action-btn delete"
          onClick={() => onDelete(task.id)}
          title="Excluir"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default TaskItem
import { useState } from "react"

function TaskInput({ onAdd }) {
  const [value, setValue] = useState("")

  const handleSubmit = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue("")
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit()
  }

  return (
    <div className="task-input-wrapper">
      <input
        className="task-input"
        type="text"
        placeholder="Nova tarefa... pressione Enter"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="add-btn" onClick={handleSubmit}>
        +
      </button>
    </div>
  )
}

export default TaskInput
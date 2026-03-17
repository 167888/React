import TaskItem from "./TaskItem"

function TaskList({ tasks, onDelete, onEdit, onToggle, onColorChange }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">◎</span>
        <p>Nenhuma tarefa ainda.<br />Adicione uma acima!</p>
      </div>
    )
  }

  const pending = tasks.filter((t) => !t.completed)
  const completed = tasks.filter((t) => t.completed)

  return (
    <div className="task-list">
      {pending.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggle={onToggle}
          onColorChange={onColorChange}
        />
      ))}
      {completed.length > 0 && pending.length > 0 && (
        <div className="section-divider">Concluídas</div>
      )}
      {completed.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggle={onToggle}
          onColorChange={onColorChange}
        />
      ))}
    </div>
  )
}

export default TaskList
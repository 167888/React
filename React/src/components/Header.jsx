function Header({ total, completed }) {
  const pending = total - completed

  return (
    <header className="header">
      <div className="header-title">
        <span className="header-icon">✦</span>
        <h1>Minhas Tarefas</h1>
      </div>
      <div className="header-stats">
        <span className="stat">
          <strong>{total}</strong> total
        </span>
        <span className="stat-divider">·</span>
        <span className="stat pending">
          <strong>{pending}</strong> pendentes
        </span>
        <span className="stat-divider">·</span>
        <span className="stat done">
          <strong>{completed}</strong> concluídas
        </span>
      </div>
    </header>
  )
}

export default Header
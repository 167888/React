import { useEffect, useRef } from "react"

const COLORS = [
  { hex: "#f5f0e8", label: "Creme" },
  { hex: "#fde8e8", label: "Rosa" },
  { hex: "#fef3cd", label: "Amarelo" },
  { hex: "#d4edda", label: "Verde" },
  { hex: "#cce5ff", label: "Azul" },
  { hex: "#e2d9f3", label: "Lilás" },
  { hex: "#fde8d0", label: "Laranja" },
  { hex: "#d1ecf1", label: "Turquesa" },
  { hex: "#f8d7da", label: "Vermelho" },
  { hex: "#e8e8e8", label: "Cinza" },
]

function ColorPicker({ current, onChange, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [onClose])

  return (
    <div className="color-picker" ref={ref}>
      <p className="color-picker-label">Cor da tarefa</p>
      <div className="color-grid">
        {COLORS.map((c) => (
          <button
            key={c.hex}
            className={`color-swatch ${current === c.hex ? "active" : ""}`}
            style={{ backgroundColor: c.hex }}
            title={c.label}
            onClick={() => onChange(c.hex)}
          />
        ))}
      </div>
    </div>
  )
}

export default ColorPicker
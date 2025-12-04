
import React from "react"
export default function TodoItem({task, onClick, onDelete}) {
    return <li
    onClick={onClick}
    className={task.completed ? "completed" : ""}
    style = {{
        cursor: "pointer",
        textDecoration: task.completed ? "line-through" : "none"
    }}
    >{task.text}
    <button onClick={onDelete} aria-label="Eliminar tarea"/> 
    </li>
}
import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onToggleComplete, onDeleteTask}) {
    return(
        <ul>
            {tasks.map((task, index)=> (
                <TodoItem 
                    key={index} 
                    task={task}
                    onClick={() => onToggleComplete && onToggleComplete(index)} 
                    onDelete={() => onDeleteTask(index)}
                />
            ))}
        </ul>
    );
}
import React, {useState} from "react";
import TodoList from "./TodoList";

export default function TodoApp(){
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');

    const handleAddTask = () => {
        if(inputValue.trim() !== ''){
            setTasks([...tasks, {text: inputValue, completed: false}]);
            setInputValue('');
        }
    }

    const handleToggleComplete = (index) => {
        const newTasks = [...tasks];
        newTasks[index].completed = !newTasks[index].completed;
        setTasks(newTasks);
    }

    const handleDeleteTask = (index) => {
    console.log("index recibido:", index);
    console.log("tareas antes:", tasks.map(t => t.text));
    
    const newTasks = tasks.filter((_, i) => i !== index);

    console.log("tareas después:", newTasks.map(t => t.text));

    setTasks(newTasks);
};


    return(
        <div>
            <h1>Todo List</h1>
            <input
            type="text"
            value={inputValue}
            onChange={(e)=> setInputValue(e.target.value)}
            />
            <button onClick={handleAddTask}>Agregar Tarea</button>
            <TodoList tasks={tasks} 
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            />
        </div>
    )
}
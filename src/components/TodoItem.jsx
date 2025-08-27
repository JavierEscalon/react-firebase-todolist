import React from 'react';

// Recibe el objeto 'task' completo y las funciones
function TodoItem({ task, onToggleComplete, onDeleteTask }) {
    const itemClass = `todo-item ${task.completed ? 'completed' : ''}`;

    return (
        <div className={itemClass}>
            <p className="todo-text">{task.text}</p>
            <div className="todo-actions">
                {/* Llama a onToggleComplete con los datos de esta tarea especifica */}        
                <button 
                    className="button-complete" 
                    onClick={() => onToggleComplete(task.id, task.completed)}
                >
                    {task.completed ? '↩️' : '✅'}
                </button>
            
                {/* Llama a onDeleteTask con el ID de esta tarea */}
                <button 
                    className="button-delete" 
                    onClick={() => onDeleteTask(task.id)}
                >
                    🗑️
                </button>
            
            </div>
        </div>
    );
}

export default TodoItem;
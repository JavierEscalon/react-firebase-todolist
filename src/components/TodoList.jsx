import React from 'react';
import TodoItem from './TodoItem';

// Recibe las nuevas funciones y las pasa a cada TodoItem
function TodoList({ tasks, onToggleComplete, onDeleteTask }) {
    return (
        <div className="todo-list-container">
            {tasks.map(task => (
                <TodoItem
                    key={task.id}
                    task={task} // Pasamos el objeto de tarea completo
                    onToggleComplete={onToggleComplete}
                    onDeleteTask={onDeleteTask}
                />
            ))}
        </div>
    );
}

export default TodoList;
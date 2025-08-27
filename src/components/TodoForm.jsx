import React, { useState } from 'react';

// Recibimos una nueva prop que sera la función para agregar tareas
function TodoForm({ onAddTask }) {
  // 1 Creamos un estado para guardar el texto del input
    const [inputText, setInputText] = useState('');

    const handleSubmit = (event) => {
    // 2 Prevenimos que la pagina se recargue al enviar el formulario
    event.preventDefault();
    if (inputText.trim() === '') return; // No agregar tareas vacias

    // 3 Ejecutamos la función que recibimos por props
    onAddTask(inputText);

    // 4 Limpiamos el input despues de agregar la tarea
    setInputText('');
    };

    return (
    // 5 Conectamos el formulario al estado
    <form className="todo-form" onSubmit={handleSubmit}>
        <input
            type="text"
            className="todo-input"
            placeholder="¿Qué necesitas hacer hoy?"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit" className="todo-button">Agregar Tarea</button>
    </form>
    );
}

export default TodoForm;
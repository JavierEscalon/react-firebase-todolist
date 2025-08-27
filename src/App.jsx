import React, { useState, useEffect } from 'react'; // Importa useEffect
import { collection, onSnapshot, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore'; // Importa funciones de Firestore
import { db } from './firebase'; // Importa la conexión a la DB
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  // 1 El estado inicial ahora es un array vacio
  const [tasks, setTasks] = useState([]);

  // 2 useEffect para leer (get) tareas de Firebase
  useEffect(() => {
    // Creamos una referencia a nuestra colección "tasks"
    const tasksCollectionRef = collection(db, 'tasks');
    
    // onSnapshot es el listener en tiempo real
    const unsubscribe = onSnapshot(tasksCollectionRef, (snapshot) => {
      setTasks(
        snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      );
    });

    // 3 Limpiamos el listener cuando el componente se desmonta
    return () => unsubscribe();
  }, []); // El array vacio [] asegura que esto se ejecute solo una vez al montar

  // 4 Función para crear (post) una nueva tarea
  const handleAddTask = async (taskText) => {
    const tasksCollectionRef = collection(db, 'tasks');
    await addDoc(tasksCollectionRef, {
      text: taskText,
      completed: false,
    });
  };
  
  // 5 Función para actualizar (update) el estado de una tarea
  const handleToggleComplete = async (id, completed) => {
    const taskDocRef = doc(db, 'tasks', id);
    await updateDoc(taskDocRef, { completed: !completed });
  };
  
  // 6 Función para borrar (delete) una tarea
  const handleDeleteTask = async (id) => {
    const taskDocRef = doc(db, 'tasks', id);
    await deleteDoc(taskDocRef);
  };


  return (
    <div className="app-container">
      <Header />
      <main>
        <TodoForm onAddTask={handleAddTask} />
        {/* 7 Pasamos las nuevas funciones a TodoList */}
        <TodoList
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
        />
      </main>
    </div>
  );
}

export default App;
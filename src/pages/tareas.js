import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';

function Tareas() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState('');
  const [idEdicion, setIdEdicion] = useState(null);

  // 🔹 Cargar tareas desde Firestore al iniciar
  useEffect(() => {
    const obtenerTareas = async () => {
      const querySnapshot = await getDocs(collection(db, "tareas"));
      const tareasFirestore = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTareas(tareasFirestore);
    };
    obtenerTareas();
  }, []);

  // 🔹 Agregar tarea a Firestore
  const agregarTarea = async () => {
    if (!texto.trim()) return;
    const nuevaTarea = {
      descripcion: texto,
      fecha: new Date().toLocaleDateString(),
    };
    const docRef = await addDoc(collection(db, "tareas"), nuevaTarea);
    setTareas([...tareas, { id: docRef.id, ...nuevaTarea }]);
    setTexto('');
  };

  // 🔹 Eliminar tarea de Firestore
  const eliminarTarea = async (id) => {
    await deleteDoc(doc(db, "tareas", id));
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  // 🔹 Editar tarea (solo carga en input)
  const editarTarea = (id) => {
    const tarea = tareas.find(t => t.id === id);
    setTexto(tarea.descripcion);
    setIdEdicion(id);
  };

  // 🔹 Actualizar tarea en Firestore
  const actualizarTarea = async () => {
    const tareaRef = doc(db, "tareas", idEdicion);
    await updateDoc(tareaRef, { descripcion: texto });
    setTareas(tareas.map(tarea =>
      tarea.id === idEdicion ? { ...tarea, descripcion: texto } : tarea
    ));
    setTexto('');
    setIdEdicion(null);
  };

  return (
    <div>
      <h1>📋 Lista de Tareas</h1>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe una tarea"
      />
      <button onClick={idEdicion ? actualizarTarea : agregarTarea}>
        {idEdicion ? 'Actualizar' : 'Agregar'}
      </button>

      <ul>
        {tareas.map(tarea => (
          <li key={tarea.id}>
            <strong>{tarea.descripcion}</strong> <em>({tarea.fecha})</em>
            <button onClick={() => editarTarea(tarea.id)}>Editar</button>
            <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tareas;
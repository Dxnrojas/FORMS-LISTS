import { set } from 'express/lib/application';
import React, { useState } from 'react';

const Form = () => {

    const [taskInput, setTaskInput] = useState(''); //setTask /// segundo paso del circuito 
    const [tasks, setTasks] = useState([]); //para guardar las tareas que se van agregando
    
    

    const sendForm = (e) => {
        e.preventDefault(); //previene el comportamiento por defecto del formulario
        setTasks([...tasks, taskInput]); //agrega la tarea al array de tareas haciendo una copia de lo priemro para que no se borren las anteriores
        setTaskInput(''); //limpia el input una vez enviado el formulario
    }

    const handleDelete = (index) => {
        setTasks(tasks.filter((_, i) => i !== index)); //filtra las tareas y elimina la tarea en el índice especificado
    }

  return (
    <>
    <form onSubmit= {(e) => sendForm(e)}>
        <input 
        onChange= {(e) => setTaskInput(e.target.value)} //guardar lo que envio el usuario en el input --- 1er paso del cirucieo
        placeholder="Ingrese la tarea" 
        value={taskInput} // tercer paso del circuito
        />
        <button type="submit">Agregar</button>
    </form>
    {tasks.lenght > 0 && tasks.map((task,index) => <li>{task}</li>)}

    <div key={index}>
        <li>
            {task}
            <button onClick={() => handleDelete(index)}>Eliminar</button>
        </li>

    </div>
    </>
  )
} 

export default Form;
     
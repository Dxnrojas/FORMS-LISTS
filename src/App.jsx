import { useState } from 'react'
import './App.css'
import Form from './components/Form/Form'

function App() {
  // const [list,setList] = useState([])

  return (
    <>
    <Form /> // parte izquierda es la propiedad que se le pasa al componente Form, parte derecha es la funcion que se ejecuta en el componente Form para actualizar el estado de la lista
    </>
  )
}

export default App

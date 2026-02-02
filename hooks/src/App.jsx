import { useState } from 'react'
import './App.css'
import { v4 as uuidv4 } from "uuid";
import useLocalStorage from './use-local-storage'

function App() {
  const [newTodo, setNewTodo] = useState("")
  const [todos, setTodos] = useLocalStorage("todolist", [])

  const handdleAddNewTodo = (e) => {
    e.preventDefault();
    setTodos([...todos, {id: uuidv4(), text: newTodo, done: false}]);
    setNewTodo("");
  }


  const handdleToggleTodo = (todoToToggle) => {
    setTodos(
      todos.map((todo) => {
        if(todo.id === todoToToggle.id){
          return {
            ...todoToToggle,
            done: !todoToToggle.done
          }
        }
        return todo;
      })
    )
  }


  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={handdleAddNewTodo}>
        <input 
          type='text'
          placeholder='Add a new todo'
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type='submit'>Add</button>
      </form>
      <ul>
        {todos.map((todo) => 
          <li key={todo.id}>
            <input 
              type='checkbox'
              checked={todo.done}
              onChange={() => handdleToggleTodo(todo)}
            />
            {todo.text}  
          </li>
        )}
      </ul>
    </div>
  )
}

export default App

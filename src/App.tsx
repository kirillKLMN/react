import { BrowserRouter } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Button } from '@mantine/core'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import './App.css'
import { useToDos } from './hooks/useToDoes'

function App() {
  const {data: todos, isLoading, isError, error} = useToDos()

  if (isLoading) return <div>Загрузка задач</div>
  if (isError) return <div>Ошибка: {error.massage}</div>


  return (
    <>
      <h1>Всего: {todos?.length} задач</h1>
      <ul>
        {todos?.map(todo => (
          <li key = {todo.id}>
            {todo.title}
            <p>
              {todo.description}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App

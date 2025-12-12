import { apiClient } from './client'
import type { Todo, CreateTodoInput, UpdateTodoInput } from '../types/todo'

export const getTodos = async (): Promise<Todo[]> => {
  const response = await apiClient.get<Todo[]>('/todos')
  return response.data
}

export const getTodoById = async (id: string): Promise<Todo> => {
  const response = await apiClient.get<Todo>(/todos/${id})
  return response.data
}

export const createTodo = async (input: CreateTodoInput): Promise<Todo> => {
  const newTodo = {
    ...input,
    createdAt: new Date().toISOString(),
  }

  const response = await apiClient.post<Todo>('/todos', newTodo)
  return response.data
}

export const createTodo = async (input: CreateTodoInput): Promise<Todo> => {
  const newTodo = {
    ...input,
    createdAt: new Date().toISOString(),
  }

  const response = await apiClient.post<Todo>('/todos', newTodo)
  return response.data
}

export const deleteTodo = async (id: string): Promise<void> => {
  await apiClient.delete(/todos/${id})
}

export const toggleTodo = async (id: string): Promise<Todo> => {
  // Сначала получаем текущую задачу
  const todo = await getTodoById(id)

  // Переключаем completed
  const updated = await updateTodo(id, {
    completed: !todo.completed,
  })

  return updated
}
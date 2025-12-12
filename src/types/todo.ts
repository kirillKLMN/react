export interface Todo {
    id: string
    title: string
    discripton: string
    completed: boolean
    createdAt: string
}

/
 * Данные для создания новой задачи
 * (без id и createdAt - их генерирует сервер)
 */
export type CreateTodoInput = Omit<Todo, 'id' | 'createdAt'>

/
 * Данные для обновления задачи
 * (все поля опциональные - можно обновить только title)
 */
export type UpdateTodoInput = Partial<Omit<Todo, 'id' | 'createdAt'>>

/
 * Статус фильтра для отображения задач
 */
export type TodoFilter = 'all' | 'active' | 'completed'

/
 * Поля для сортировки задач
 */
export type TodoSortField = 'createdAt' | 'title' | 'completed'

/**
 * Направление сортировки
 */
export type SortDirection = 'asc' | 'desc'
```
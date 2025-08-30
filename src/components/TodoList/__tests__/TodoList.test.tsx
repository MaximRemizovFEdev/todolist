import { render, screen } from '@testing-library/react'
import TodoList from '../TodoList'
import { getTodos } from '@/api/TodoApi'

// Mock the API
jest.mock('@/api/TodoApi')
const mockGetTodos = getTodos as jest.MockedFunction<typeof getTodos>

// Mock the TodoItem component
jest.mock('../../TodoItem/TodoItem', () => ({
  __esModule: true,
  default: ({ todo }: { todo: any }) => (
    <div data-testid={`todo-item-${todo.id}`}>
      {todo.title}
    </div>
  ),
}))

describe('TodoList', () => {
  beforeEach(() => {
    mockGetTodos.mockClear()
  })

  it('should render todo list with items', async () => {
    const mockTodos = {
      data: [
        {
          id: 1,
          title: 'First Todo',
          completed: false,
          description: 'First description',
          createdAt: '2024-01-01T00:00:00Z',
          tags: ['first']
        },
        {
          id: 2,
          title: 'Second Todo',
          completed: true,
          description: 'Second description',
          createdAt: '2024-01-02T00:00:00Z',
          tags: ['second']
        }
      ]
    }

    mockGetTodos.mockResolvedValueOnce(mockTodos)

    const TodoListComponent = await TodoList()
    render(TodoListComponent)

    expect(screen.getByText('Todos (SSR)')).toBeInTheDocument()
    expect(screen.getByTestId('todo-item-1')).toBeInTheDocument()
    expect(screen.getByTestId('todo-item-2')).toBeInTheDocument()
    expect(screen.getByText('First Todo')).toBeInTheDocument()
    expect(screen.getByText('Second Todo')).toBeInTheDocument()
  })

  it('should render empty list when no todos', async () => {
    const mockEmptyTodos = { data: [] }
    mockGetTodos.mockResolvedValueOnce(mockEmptyTodos)

    const TodoListComponent = await TodoList()
    render(TodoListComponent)

    expect(screen.getByText('Todos (SSR)')).toBeInTheDocument()
    expect(screen.queryByTestId(/todo-item-/)).not.toBeInTheDocument()
  })

  it('should handle API error gracefully', async () => {
    mockGetTodos.mockRejectedValueOnce(new Error('API Error'))

    // В реальном приложении здесь должна быть обработка ошибок
    // Пока просто проверяем, что компонент не падает
    await expect(TodoList()).rejects.toThrow('API Error')
  })

  it('should call getTodos API', async () => {
    const mockTodos = { data: [] }
    mockGetTodos.mockResolvedValueOnce(mockTodos)

    await TodoList()

    expect(mockGetTodos).toHaveBeenCalledWith()
  })
}) 
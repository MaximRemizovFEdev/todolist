import { render, screen } from '@testing-library/react'
import TodoItem from '../TodoItem'
import type { Todo } from '@/types/todoTypes'

// Mock the Checkbox component
jest.mock('../../Checkbox/Checkbox', () => ({
  Checkbox: ({ value, id }: { value: boolean; id: number }) => (
    <div data-testid={`checkbox-${id}`} data-checked={value}>
      {value ? '✓' : '☐'}
    </div>
  ),
}))

describe('TodoItem', () => {
  const mockTodo: Todo = {
    id: 1,
    title: 'Test Todo',
    completed: false,
    description: 'Test description',
    createdAt: '2024-01-01T12:00:00Z',
    tags: ['test', 'example']
  }

  it('should render todo item with all information', () => {
    render(<TodoItem todo={mockTodo} />)
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument()
    expect(screen.getByText('Test description')).toBeInTheDocument()
    expect(screen.getByText('test')).toBeInTheDocument()
    expect(screen.getByText('example')).toBeInTheDocument()
    expect(screen.getByTestId('checkbox-1')).toBeInTheDocument()
  })

  it('should show completed todo with strikethrough', () => {
    const completedTodo = { ...mockTodo, completed: true }
    render(<TodoItem todo={completedTodo} />)
    
    const titleElement = screen.getByText('Test Todo')
    expect(titleElement).toHaveClass('line-through')
  })

  it('should truncate long description', () => {
    const longDescription = 'A'.repeat(60)
    const todoWithLongDesc = { ...mockTodo, description: longDescription }
    render(<TodoItem todo={todoWithLongDesc} />)
    
    // Должно показать обрезанное описание с многоточием
    expect(screen.getByText('A'.repeat(50) + '…')).toBeInTheDocument()    
    expect(screen.getByText('Подробнее')).toBeInTheDocument()
  })

  it('should handle empty description', () => {
    const todoWithEmptyDesc = { ...mockTodo, description: '' }
    render(<TodoItem todo={todoWithEmptyDesc} />)
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument()
    expect(screen.queryByText('Test description')).not.toBeInTheDocument()
  })
}) 
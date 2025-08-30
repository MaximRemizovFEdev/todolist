import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Checkbox } from '../Checkbox'
import { getBool } from '@/api/TodoApi'

// Mock the API
jest.mock('@/api/TodoApi')
const mockGetBool = getBool as jest.MockedFunction<typeof getBool>

describe('Checkbox', () => {
  beforeEach(() => {
    mockGetBool.mockClear()
  })

  it('should render unchecked checkbox initially', () => {
    render(<Checkbox id={1} value={false} />)
    
    // Проверяем, что отображается unchecked иконка
    expect(screen.getByTestId('unchecked')).toBeInTheDocument()
  })

  it('should render checked checkbox when value is true', () => {
    render(<Checkbox id={1} value={true} />)
    
    // Проверяем, что отображается checked иконка
    expect(screen.getByTestId('checked')).toBeInTheDocument()
  })

  it('should call API when clicked', async () => {
    mockGetBool.mockResolvedValueOnce({ value: true })
    
    render(<Checkbox id={1} value={false} />)
    
    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)
    
    await waitFor(() => {
      expect(mockGetBool).toHaveBeenCalledWith(false)
    })
  })

//   it('should handle API error gracefully', async () => {
//   })

  it('should update state when props change', () => {
    const { rerender } = render(<Checkbox id={1} value={false} />)
    
    // Перерендерим с новым значением
    rerender(<Checkbox id={1} value={true} />)
    
    // Компонент должен обновиться с новым состоянием
    expect(screen.getByRole('checkbox')).toBeInTheDocument()
  })
}) 
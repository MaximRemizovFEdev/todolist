import { getTodos, getBool } from '../TodoApi'
import { BASE_URL } from '@/constants/constants'

// Mock fetch
const mockFetch = fetch as jest.MockedFunction<typeof fetch>

describe('TodoApi', () => {
  beforeEach(() => {
    mockFetch.mockClear()
  })

  describe('getTodos', () => {
    it('should fetch todos successfully', async () => {
      const mockTodos = {
        data: [
          {
            id: 1,
            title: 'Test Todo',
            completed: false,
            description: 'Test description',
            createdAt: '2024-01-01T00:00:00Z',
            tags: ['test']
          }
        ]
      }

      mockFetch.mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockTodos),
      } as any)

      const result = await getTodos<{data: any[]}>()

      expect(mockFetch).toHaveBeenCalledWith(`${BASE_URL}/api/todo-list`, {
        cache: 'no-store',
      })
      expect(result).toEqual(mockTodos)
    })

    it('should handle fetch error', async () => {
      const error = new Error('Network error')
      mockFetch.mockRejectedValueOnce(error)

      await expect(getTodos()).rejects.toThrow('Network error')
    })
  })

  describe('getBool', () => {
    it('should send boolean value and return response', async () => {
      const mockResponse = { value: true }
      
      mockFetch.mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockResponse),
      } as any)

      const result = await getBool(false)

      expect(mockFetch).toHaveBeenCalledWith(`${BASE_URL}/api/get-bool`, {
        cache: 'no-store',
        body: JSON.stringify({ value: false }),
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      expect(result).toEqual(mockResponse)
    })

    it('should handle fetch error in getBool', async () => {
      const error = new Error('API error')
      mockFetch.mockRejectedValueOnce(error)

      await expect(getBool(true)).rejects.toThrow('API error')
    })
  })
}) 
import '@testing-library/jest-dom'

// Mock fetch globally
global.fetch = jest.fn()

// Mock CSS modules
jest.mock('*.module.css', () => ({
  main: 'main-class',
  list: 'list-class',
})) 
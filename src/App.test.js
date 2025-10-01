import { render, screen } from '@testing-library/react'
import App from './App'

test('renders landing page text', () => {
  render(<App />)

  // looks for text in the document
  expect(screen.getByText(/landing/i)).toBeInTheDocument()
})

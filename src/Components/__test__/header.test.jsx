import { render } from '@testing-library/react'
import { expect, test, describe } from 'vitest'
import Header from '../header'

describe('Header', () => {
  test('shows the booby title', () => {
    const { getByText } = render(<Header />)
    expect(getByText('booby')).toBeInTheDocument()
  })
  test('renders the Sponsor button', () => {
    const { getByRole } = render(<Header />)
    const buttonElement = getByRole('button')
    expect(buttonElement).toHaveAttribute('name', 'sponsorbutton')
  })
})

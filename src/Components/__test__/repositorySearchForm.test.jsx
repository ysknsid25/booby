import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import RepositorySearchForm from '@/Components/repositorySearchForm'

describe('RepositorySearchForm', () => {
  test('renders the language selector', () => {
    const { getAllByRole } = render(<RepositorySearchForm language='php' sort='stars' />)
    const selectElements = getAllByRole('combobox')
    const targetElement = selectElements.find(
      (element) => element.getAttribute('name') === 'language',
    )
    expect(targetElement).toBeInTheDocument()
  })
  test('renders the sort selector', () => {
    const { getAllByRole } = render(<RepositorySearchForm language='php' sort='stars' />)
    const selectElements = getAllByRole('combobox')
    const targetElement = selectElements.find((element) => element.getAttribute('name') === 'sort')
    expect(targetElement).toBeInTheDocument()
  })
  test('renders the search button', () => {
    const { getByRole } = render(<RepositorySearchForm language='php' sort='stars' />)
    const buttonElements = getByRole('button')
    expect(buttonElements).toHaveAttribute('id', 'searchbutton')
  })
})

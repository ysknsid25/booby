import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import Select from '@/Components/select'

const options = [
  { label: 'A', value: 'a' },
  { label: 'B', value: 'b' },
]

describe('Select', () => {
  test('sets the name attribute on the select element', () => {
    const { getByRole } = render(
      <Select name='optionstest' defaultVal={options[0].value} options={options} />,
    )
    const selectElement = getByRole('combobox')
    expect(selectElement).toHaveAttribute('name', 'optionstest')
  })
  test('selects the default value', () => {
    const defaultVal = 'a'
    const { getByRole } = render(
      <Select name='optionstest' options={options} defaultVal={options[0].value} />,
    )
    const selectElement = getByRole('combobox')
    const selectedOptionValue = selectElement.selectedOptions[0].value
    expect(selectedOptionValue).toBe(defaultVal)
  })
})

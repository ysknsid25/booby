import { render } from '@testing-library/react'
import { expect, test, vi } from 'vitest';
import Pagination from '@/Components/pagination'

vi.mock('next/router', () => ({
  useRouter: vi.fn().mockReturnValue({
    pathname: '/',
    query: { language: 'javascript' },
  }),
}))

describe('Pagination', () => {
  test('shows one link per page for up to six pages', () => {
    const totalCount = 100
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 2
    const { getAllByRole } = render(
      <Pagination currentPage={1} totalCount={totalCount} perPage={perPage} />,
    )
    expect(getAllByRole('link')).toHaveLength(totalPage)
  })
  test('Does the link to the first page show up when there is 7 pages or more?', () => {
    const totalCount = 350
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getByRole } = render(
      <Pagination currentPage={12} totalCount={totalCount} perPage={perPage} />,
    )
    const pagination = getByRole('navigation')
    const children = pagination.children
    expect(children[0].textContent).toBe('1')
  })
  test('shows an ellipsis for seven or more pages', () => {
    const totalCount = 350
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getByText } = render(
      <Pagination currentPage={1} totalCount={totalCount} perPage={perPage} />,
    )
    expect(getByText('...')).toBeInTheDocument()
  })
  test('Does the link to the last page show up when there is 7 pages or more?', () => {
    const totalCount = 350
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getByRole } = render(
      <Pagination currentPage={1} totalCount={totalCount} perPage={perPage} />,
    )
    const pagination = getByRole('navigation')
    const children = pagination.children
    expect(children[children.length - 1].textContent).toBe(totalPage.toString())
  })
  test('shows six links on the first of seven pages', () => {
    const totalCount = 301
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getAllByRole } = render(
      <Pagination currentPage={1} totalCount={totalCount} perPage={perPage} />,
    )
    expect(getAllByRole('link')).toHaveLength(6)
  })
  test('Does the first and last page link show up when being 7 pages or more, while being on page 4', () => {
    const totalCount = 301
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 13
    const { getByRole } = render(
      <Pagination currentPage={4} totalCount={totalCount} perPage={perPage} />,
    )
    const pagination = getByRole('navigation')
    const children = pagination.children
    expect(children[0].textContent).toBe('1')
    expect(children[children.length - 1].textContent).toBe(totalPage.toString())
  })
  test('shows ellipses on both sides of page four of seven', () => {
    const totalCount = 301
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getByRole } = render(
      <Pagination currentPage={4} totalCount={totalCount} perPage={perPage} />,
    )
    const pagination = getByRole('navigation')
    const children = pagination.children
    expect(children[1].textContent).toBe('...')
    expect(children[children.length - 2].textContent).toBe('...')
  })
  test('shows seven links on page four of seven', () => {
    const totalCount = 301
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getAllByRole } = render(
      <Pagination currentPage={4} totalCount={totalCount} perPage={perPage} />,
    )
    expect(getAllByRole('link')).toHaveLength(7)
  })
  test('shows a leading ellipsis two pages before the last page', () => {
    const totalCount = 301
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getByRole } = render(
      <Pagination currentPage={totalPage - 2} totalCount={totalCount} perPage={perPage} />,
    )
    const pagination = getByRole('navigation')
    const children = pagination.children
    expect(children[1].textContent).toBe('...')
    expect(children[children.length - 1].textContent).not.toBe('...')
  })
  test('shows six links two pages before the last page', () => {
    const totalCount = 301
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 7
    const { getAllByRole } = render(
      <Pagination currentPage={totalPage - 2} totalCount={totalCount} perPage={perPage} />,
    )
    expect(getAllByRole('link')).toHaveLength(6)
  })
  test('limits pagination to the first 1,000 results', () => {
    const totalCount = 2000
    const perPage = 50
    const { getAllByRole, queryByText } = render(
      <Pagination currentPage={20} totalCount={totalCount} perPage={perPage} />,
    )
    const links = getAllByRole('link')
    const lastLink = links[links.length - 1]
    expect(lastLink.textContent).toBe('20')
    expect(queryByText('21')).toBeNull()
  })
  test('highlights the current page', () => {
    const totalCount = 500
    const perPage = 50
    const { getByText } = render(
      <Pagination currentPage={2} totalCount={totalCount} perPage={perPage} />,
    )
    const activePageLink = getByText('2')
    expect(activePageLink).toHaveClass('bg-indigo-600')
  })
  test('preserves the language filter in the link to page nine', () => {
    const totalCount = 500
    const perPage = 50
    const totalPage = Math.ceil(totalCount / perPage) // 10
    const { getByText } = render(
      <Pagination currentPage={8} totalCount={totalCount} perPage={perPage} />,
    )
    const link = getByText('9')
    expect(link).toHaveAttribute('href', '/?language=javascript&page=9')
  })
})

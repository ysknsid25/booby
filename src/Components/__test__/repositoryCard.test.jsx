import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import RepositoryCard from '@/Components/repositoryCard'

const repository = {
  id: 1,
  htmlUrl: 'https://github.com/ysknsid25/booby',
  repositoryName: 'booby',
  avatorUrl: 'https://avatars.githubusercontent.com/u/62782878?v=4',
  description: 'コントリビュートしやすそうなOSSプロジェクトを探すためのツールです',
  stargazersCount: 100,
  watchersCount: 200,
  forksCount: 300,
}

describe('RepositoryCard', () => {
  test('displays the repository image', () => {
    const { getByRole } = render(<RepositoryCard repository={repository} />)
    const imgElement = getByRole('img')
    const src = imgElement.getAttribute('src')
    const exp = '/_next/image?url=' + encodeURIComponent(repository.avatorUrl) + '&w=128&q=75'
    expect(src).toBe(exp)
  })
  test('displays the repository name', () => {
    const { getByText } = render(<RepositoryCard repository={repository} />)
    expect(getByText(repository.repositoryName)).toBeInTheDocument()
  })
  test('displays the repository description', () => {
    const { getByText } = render(<RepositoryCard repository={repository} />)
    expect(getByText(repository.description)).toBeInTheDocument()
  })
  test('displays the star count', () => {
    const { getByText } = render(<RepositoryCard repository={repository} />)
    expect(getByText(repository.stargazersCount)).toBeInTheDocument()
  })
  test('displays the watcher count', () => {
    const { getByText } = render(<RepositoryCard repository={repository} />)
    expect(getByText(repository.watchersCount)).toBeInTheDocument()
  })
  test('displays the fork count', () => {
    const { getByText } = render(<RepositoryCard repository={repository} />)
    expect(getByText(repository.forksCount)).toBeInTheDocument()
  })
  test('shows the "show detail" link', () => {
    const { getByText } = render(<RepositoryCard repository={repository} />)
    expect(getByText('show detail')).toBeInTheDocument()
  })
  test('points the "show detail" link to the repository URL', () => {
    const { getByRole } = render(<RepositoryCard repository={repository} />)
    const anchorElement = getByRole('link')
    const href = anchorElement.getAttribute('href')
    expect(href).toBe(repository.htmlUrl)
  })
})

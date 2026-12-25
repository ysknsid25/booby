import Link from 'next/link'
import { useRouter } from 'next/router'

type Props = {
  currentPage: number
  totalCount: number
  perPage: number
}

/**
 * Builds the list of page numbers to display.
 *
 * @param {number} currentPage - The current page number.
 * @param {number} totalPage - The total number of pages.
 * @returns {Array<string | number>} - Page numbers and ellipses for skipped ranges.
 */
function getPageNumbers(currentPage: number, totalPage: number): Array<string | number> {
  const pagesArray: Array<string | number> = []

  const startPage =
    currentPage >= totalPage - 1 ? Math.max(totalPage - 4, 1) : Math.max(currentPage - 2, 1)
  const endPage = currentPage <= 2 ? Math.min(5, totalPage) : Math.min(currentPage + 2, totalPage)

  for (let i = startPage; i <= endPage; i++) {
    pagesArray.push(i)
  }

  if (startPage >= 2) {
    if (totalPage > 6) pagesArray.unshift('...')
    pagesArray.unshift(1)
  }
  if (endPage <= totalPage - 1) {
    if (totalPage > 6) pagesArray.push('...')
    pagesArray.push(totalPage)
  }

  return pagesArray
}

export default function Pagination({ currentPage, totalCount, perPage }: Props) {
  const router = useRouter()
  let totalPage = Math.ceil(totalCount / perPage)
  const apiMaxCount = 1000
  if (totalCount > apiMaxCount) {
    totalPage = Math.floor(apiMaxCount / perPage)
  }
  let pageNumbers: Array<string | number> = getPageNumbers(currentPage, totalPage)
  return (
    <div className='flex items-center justify-center bg-white px-4 py-3 sm:px-6'>
      <nav className='inline-flex gap-x-1.5' aria-label='Pagination'>
        {pageNumbers.map((pageNumber, i) => {
          if (pageNumber === '...') {
            return (
              <span
                key={i}
                className='w-10 h-10 rounded-full inline-flex items-center text-lg justify-center'
              >
                ...
              </span>
            )
          }
          return (
            <Link
              key={i}
              href={{ pathname: router.pathname, query: { ...router.query, page: pageNumber } }}
              className={`w-10 h-10 rounded-full inline-flex items-center justify-center text-sm ${
                pageNumber === currentPage
                  ? 'bg-indigo-600 font-semibold text-white'
                  : 'ring-1 ring-inset ring-gray-300'
              }`}
            >
              {pageNumber}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

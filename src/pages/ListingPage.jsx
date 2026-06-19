import { useState, useMemo } from 'react'
import { useListings } from '../hooks/useListings'
import ListingCard from '../components/ListingCard'
import SearchFilter from '../components/SearchFilter'

const ListingPage = ({ refreshKey }) => {
  const { listings, loading, error, refetch } = useListings(refreshKey)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const filteredListings = useMemo(() => {
    return listings.filter((listing) => {
      const lowerSearch = searchTerm.toLowerCase()
      const matchesSearch =
        listing.title?.toLowerCase().includes(lowerSearch) ||
        listing.description?.toLowerCase().includes(lowerSearch) ||
        Object.values(listing.fields || {}).some((value) =>
          String(value).toLowerCase().includes(lowerSearch)
        )
      const matchesCategory = !selectedCategory || listing.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [listings, searchTerm, selectedCategory])

  const handleSearch = (term) => {
    setSearchTerm(term)
  }

  const handleFilter = (category) => {
    setSelectedCategory(category)
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        Error: {error}
        <button
          onClick={refetch}
          className="ml-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div>
      <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : filteredListings.length === 0 ? (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded text-center">
          No listings found. Try adjusting your search or filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <ListingCard key={listing._id || listing.id} listing={listing} />
          ))}
        </div>
      )}

      <div className="mt-8 text-center text-gray-600">
        Showing {filteredListings.length} of {listings.length} listings
      </div>
    </div>
  )
}

export default ListingPage

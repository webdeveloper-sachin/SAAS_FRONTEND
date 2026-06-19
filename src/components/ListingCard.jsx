const ListingCard = ({ listing }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{listing.title}</h3>
      <p className="text-gray-600 text-sm mb-4">{listing.description}</p>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-gray-500 text-sm">Price</p>
          <p className="text-lg font-bold text-green-600">${listing.price}</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm">Category</p>
          <p className="text-lg font-semibold text-gray-700">{listing.category}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-500 text-sm">Location</p>
        <p className="text-gray-700">{listing.location}</p>
      </div>

      {listing.fields && Object.keys(listing.fields).length > 0 && (
        <div className="mb-4 border-t border-gray-200 pt-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Additional Details</h4>
          <div className="grid gap-2 text-sm text-gray-700">
            {Object.entries(listing.fields).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-2">
                <span className="font-medium text-gray-600">{key}:</span>
                <span>{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        {listing.status && (
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            listing.status === 'active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {listing.status}
          </span>
        )}
        {listing.featured && (
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            Featured
          </span>
        )}
      </div>
    </div>
  )
}

export default ListingCard

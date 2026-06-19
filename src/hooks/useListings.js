import { useState, useEffect } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export const useListings = (refreshKey = 0) => {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchListings = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE}/products`, {
        credentials: 'include',
      })
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result?.message || 'Failed to fetch listings')
      }
      setListings(result.data || [])
      setError(null)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching listings:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchListings()
  }, [refreshKey])

  return { listings, loading, error, refetch: fetchListings }
}

export const useCreateListing = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const createListing = async (formData) => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result?.message || 'Failed to create listing')
      }

      return result.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { createListing, loading, error }
}

export const useListing = (id) => {
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_BASE}/products/${id}`, {
          credentials: 'include',
        })
        const result = await response.json()
        if (!response.ok) {
          throw new Error(result?.message || 'Failed to fetch listing')
        }
        setListing(result.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchListing()
    }
  }, [id])

  return { listing, loading, error }
}

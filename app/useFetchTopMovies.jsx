"use client"
import { useState, useEffect } from "react"
import axios from "axios"

const useFetchTopMovies = () => {
  const [topMovies, setTopMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTopMovies = async () => {
      try {
        const options = {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`,
          },
        }

        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/popular?",
          options
        )

        const { results } = response.data
        setTopMovies(results)
        setLoading(false)
      } catch (err) {
        setError(err)
        setLoading(false)
      }
    }

    fetchTopMovies()
  }, [])

  return { topMovies, loading, error }
}

export default useFetchTopMovies

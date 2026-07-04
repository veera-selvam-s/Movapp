"use client"

import { useEffect, useState } from "react"
import { Container, Box } from "@mui/material"
import HeroCarousel from "@/components/HeroCarousel"
import MovieSection from "@/components/MovieSection"
import CelebritySection from "@/components/CelebritySection"
import AnimatedPage from "@/components/AnimatedPage"
import SkeletonLoader from "@/components/SkeletonLoader"
import { useDispatch } from "react-redux"
import { setMovies } from "@/redux/features/movieSlice"
import type { Movie } from "@/lib/types"

export default function Home() {
  const [popularMovies, setPopularMovies] = useState<Movie[]>([])
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([])
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([])
  const [nowPlayingMovies, setNowPlayingMovies] = useState<Movie[]>([])
  const [popularCelebrities, setPopularCelebrities] = useState<any[]>([])
  const [fanFavorites, setFanFavorites] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchMovies = async () => {
      const parseResults = (payload: unknown): Movie[] => {
        if (!payload || typeof payload !== "object") {
          return []
        }

        const maybeResults = (payload as { results?: unknown }).results
        return Array.isArray(maybeResults) ? (maybeResults as Movie[]) : []
      }

      const fetchCollection = async (url: string) => {
        const res = await fetch(url)
        const data = await res.json()

        if (!res.ok) {
          const message = typeof data?.error === "string" ? data.error : `Request failed for ${url}`
          throw new Error(message)
        }

        return data
      }

      try {
        const [
          popularData,
          upcomingData,
          topRatedData,
          nowPlayingData,
          celebritiesData,
          trendingData,
        ] = await Promise.all([
          fetchCollection(`/api/tmdb/movie/popular?language=en-US&page=1`),
          fetchCollection(`/api/tmdb/movie/upcoming?language=en-US&page=1`),
          fetchCollection(`/api/tmdb/movie/top_rated?language=en-US&page=1`),
          fetchCollection(`/api/tmdb/movie/now_playing?language=en-US&page=1`),
          fetchCollection(`/api/tmdb/person/popular?language=en-US&page=1`),
          fetchCollection(`/api/tmdb/trending/movie/week`),
        ])

        const popularResults = parseResults(popularData)
        const upcomingResults = parseResults(upcomingData)
        const topRatedResults = parseResults(topRatedData)
        const nowPlayingResults = parseResults(nowPlayingData)
        const celebrityResults = parseResults(celebritiesData)
        const trendingResults = parseResults(trendingData)

        setPopularMovies(popularResults)
        setUpcomingMovies(upcomingResults)
        setTopRatedMovies(topRatedResults)
        setNowPlayingMovies(nowPlayingResults)
        setPopularCelebrities(celebrityResults)
        setFanFavorites(trendingResults)

        // Store all movies in Redux for use in favorites
        const allMovies = [
          ...popularResults,
          ...upcomingResults,
          ...topRatedResults,
          ...nowPlayingResults,
          ...trendingResults,
        ]

        // Remove duplicates by id
        const uniqueMovies = Array.from(new Map(allMovies.map((movie) => [movie.id, movie])).values())

        dispatch(setMovies(uniqueMovies))
        setLoading(false)
      } catch (error) {
        console.error("Error fetching movies:", error)
        setPopularMovies([])
        setUpcomingMovies([])
        setTopRatedMovies([])
        setNowPlayingMovies([])
        setPopularCelebrities([])
        setFanFavorites([])
        setLoading(false)
      }
    }

    fetchMovies()
  }, [dispatch])

  return (
      <AnimatedPage>
        {loading ? (
            <>
              <SkeletonLoader type="hero" />
              <Container maxWidth="xl" sx={{ py: 4 }}>
                <Box sx={{ mb: 6 }}>
                  <SkeletonLoader type="grid" count={5} />
                </Box>
                <Box sx={{ mb: 6 }}>
                  <SkeletonLoader type="grid" count={5} />
                </Box>
                <Box sx={{ mb: 6 }}>
                  <SkeletonLoader type="grid" count={5} />
                </Box>
              </Container>
            </>
        ) : (
            <>
              <HeroCarousel movies={popularMovies.slice(0, 5)} />
              <Container maxWidth="xl" sx={{ py: 4 }}>
                <MovieSection title="Popular Movies" movies={popularMovies} />
                <MovieSection title="Upcoming Movies" movies={upcomingMovies} />
                <MovieSection title="Top Rated Movies" movies={topRatedMovies} />
                <CelebritySection title="Most Popular Celebrities" celebrities={popularCelebrities} />
                <MovieSection title="Fan Favorites" movies={fanFavorites} />
                <MovieSection title="Now Playing in Theaters" movies={nowPlayingMovies} />
              </Container>
            </>
        )}
      </AnimatedPage>
  )
}

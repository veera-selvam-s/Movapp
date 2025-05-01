"use client"

import { useEffect, useState } from "react"
import { Container, Box } from "@mui/material"
import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import MovieSection from "@/components/MovieSection"
import AnimatedPage from "@/components/AnimatedPage"
import Loading from "./loading"
import { useDispatch } from "react-redux"
import { setMovies } from "@/redux/features/movieSlice"
import type { Movie } from "@/lib/types"

export default function Home() {
  const [popularMovies, setPopularMovies] = useState<Movie[]>([])
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([])
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [popularRes, upcomingRes, topRatedRes] = await Promise.all([
          fetch(
            `https://api.themoviedb.org/3/movie/popular?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
          fetch(
            `https://api.themoviedb.org/3/movie/upcoming?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
          fetch(
            `https://api.themoviedb.org/3/movie/top_rated?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
        ])

        const [popularData, upcomingData, topRatedData] = await Promise.all([
          popularRes.json(),
          upcomingRes.json(),
          topRatedRes.json(),
        ])

        setPopularMovies(popularData.results)
        setUpcomingMovies(upcomingData.results)
        setTopRatedMovies(topRatedData.results)

        // Store all movies in Redux for use in favorites
        const allMovies = [...popularData.results, ...upcomingData.results, ...topRatedData.results]

        // Remove duplicates by id
        const uniqueMovies = Array.from(new Map(allMovies.map((movie) => [movie.id, movie])).values())

        dispatch(setMovies(uniqueMovies))
        setLoading(false)
      } catch (error) {
        console.error("Error fetching movies:", error)
        setLoading(false)
      }
    }

    fetchMovies()
  }, [dispatch])

  if (loading) return <Loading />

  return (
    <Box sx={{ bgcolor: "#0f1821", minHeight: "100vh", color: "#fff" }}>
      <Navbar />
      <AnimatedPage>
        {popularMovies.length > 0 && <HeroSection movie={popularMovies[0]} />}
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <MovieSection title="Popular Movies" movies={popularMovies} />
          <MovieSection title="Upcoming Movies" movies={upcomingMovies} />
          <MovieSection title="Top Rated Movies" movies={topRatedMovies} />
        </Container>
      </AnimatedPage>
    </Box>
  )
}

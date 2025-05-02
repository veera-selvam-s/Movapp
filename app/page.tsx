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
      try {
        const [
          popularRes,
          upcomingRes,
          topRatedRes,
          nowPlayingRes,
          celebritiesRes,
          trendingRes,
        ] = await Promise.all([
          fetch(
              `https://api.themoviedb.org/3/movie/popular?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
          fetch(
              `https://api.themoviedb.org/3/movie/upcoming?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
          fetch(
              `https://api.themoviedb.org/3/movie/top_rated?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
          fetch(
              `https://api.themoviedb.org/3/movie/now_playing?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
          fetch(
              `https://api.themoviedb.org/3/person/popular?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
          ),
          fetch(
              `https://api.themoviedb.org/3/trending/movie/week?api_key=813e4d6e9a0fa4f3d4ee41fc05061863`,
          ),
        ])

        const [
          popularData,
          upcomingData,
          topRatedData,
          nowPlayingData,
          celebritiesData,
          trendingData,
        ] = await Promise.all([
          popularRes.json(),
          upcomingRes.json(),
          topRatedRes.json(),
          nowPlayingRes.json(),
          celebritiesRes.json(),
          trendingRes.json(),
        ])

        setPopularMovies(popularData.results)
        setUpcomingMovies(upcomingData.results)
        setTopRatedMovies(topRatedData.results)
        setNowPlayingMovies(nowPlayingData.results)
        setPopularCelebrities(celebritiesData.results)
        setFanFavorites(trendingData.results)

        // Store all movies in Redux for use in favorites
        const allMovies = [
          ...popularData.results,
          ...upcomingData.results,
          ...topRatedData.results,
          ...nowPlayingData.results,
          ...trendingData.results,
        ]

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

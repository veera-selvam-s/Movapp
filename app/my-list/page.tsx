"use client"

import { useEffect, useState } from "react"
import { Container, Typography, Box, CircularProgress, Button } from "@mui/material"
import { useSelector, useDispatch } from "react-redux"
import { motion, type Variants } from "framer-motion"
import type { RootState } from "@/redux/store"
import MovieCard from "@/components/MovieCard"
import AnimatedPage from "@/components/AnimatedPage"
import AnimatedText from "@/components/AnimatedText"
import { setMovies, setFavorites, removeFromFavorites } from "@/redux/features/movieSlice"
import type { FavoriteItem, MediaType, Movie } from "@/lib/types"
import { readFavorites, toggleStoredFavorite } from "@/lib/favorites"

type FavoriteMedia = Movie & { mediaType: MediaType }

const toMovieCardData = (data: any, mediaType: MediaType): FavoriteMedia => ({
  id: data.id,
  title: mediaType === "tv" ? data.name : data.title,
  poster_path: data.poster_path,
  backdrop_path: data.backdrop_path,
  vote_average: data.vote_average,
  overview: data.overview,
  release_date: mediaType === "tv" ? data.first_air_date : data.release_date,
  mediaType,
})

export default function MyListPage() {
  const favorites = useSelector((state: RootState) => state.movies.favorites)
  const allMovies = useSelector((state: RootState) => state.movies.movies)
  const [favoriteMovies, setFavoriteMovies] = useState<FavoriteMedia[]>([])
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(setFavorites(readFavorites()))

    const fetchMoviesIfNeeded = async () => {
      if (allMovies.length === 0) {
        try {
          const [popularRes, topRatedRes] = await Promise.all([
            fetch(`/api/tmdb/movie/popular?language=en-US&page=1`),
            fetch(`/api/tmdb/movie/top_rated?language=en-US&page=1`),
          ])

          const [popularData, topRatedData] = await Promise.all([popularRes.json(), topRatedRes.json()])
          const combinedMovies = [...popularData.results, ...topRatedData.results]
          const uniqueMovies = Array.from(new Map(combinedMovies.map((movie) => [movie.id, movie])).values()) as Movie[]

          dispatch(setMovies(uniqueMovies))
        } catch (error) {
          console.error("Error fetching movies:", error)
        }
      }
    }

    fetchMoviesIfNeeded()
  }, [allMovies.length, dispatch])

  useEffect(() => {
    const cachedMovies = allMovies
      .filter((movie) => favorites.some((favorite) => favorite.mediaType === "movie" && favorite.id === movie.id))
      .map((movie) => ({ ...movie, mediaType: "movie" as const }))

    const fetchMissingMovies = async () => {
      const missingFavorites = favorites.filter(
        (favorite) => !cachedMovies.some((movie) => movie.mediaType === favorite.mediaType && movie.id === favorite.id),
      )

      if (missingFavorites.length > 0) {
        const missingMovies = await Promise.all(
          missingFavorites.map(async (favorite) => {
            try {
              const res = await fetch(`/api/tmdb/${favorite.mediaType}/${favorite.id}?language=en-US`)
              if (!res.ok) {
                return null
              }

              return toMovieCardData(await res.json(), favorite.mediaType)
            } catch (error) {
              console.error(`Error fetching favorite ${favorite.mediaType}:${favorite.id}:`, error)
              return null
            }
          }),
        )

        const validMovies = missingMovies.filter(Boolean) as FavoriteMedia[]
        const movieOnlyResults = validMovies.filter((movie) => movie.mediaType === "movie")
        if (movieOnlyResults.length > 0) {
          dispatch(setMovies([...allMovies, ...movieOnlyResults]))
        }

        setFavoriteMovies([...cachedMovies, ...validMovies])
      } else {
        setFavoriteMovies(cachedMovies)
      }

      setLoading(false)
    }

    fetchMissingMovies()
  }, [favorites, allMovies, dispatch])

  const handleRemoveFromFavorites = (favorite: FavoriteItem) => {
    dispatch(removeFromFavorites(favorite))
    toggleStoredFavorite(favorite)
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <AnimatedPage>
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            mb: 6,
            fontWeight: "bold",
            position: "relative",
            display: "inline-block",
            "&:after": {
              content: '""',
              position: "absolute",
              bottom: "-10px",
              left: 0,
              width: "60px",
              height: "4px",
              backgroundColor: "#1c7a4c",
              borderRadius: "2px",
            },
          }}
        >
          <AnimatedText text="My List" />
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: "#1c7a4c" }} />
          </Box>
        ) : favoriteMovies.length > 0 ? (
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 3,
                justifyContent: {
                  xs: "center",
                  sm: "flex-start",
                },
              }}
            >
              {favoriteMovies.map((movie, index) => (
                <Box
                  key={`${movie.mediaType}:${movie.id}`}
                  sx={{
                    width: {
                      xs: "calc(100% - 24px)",
                      sm: "calc(50% - 24px)",
                      md: "calc(33.333% - 24px)",
                      lg: "calc(25% - 24px)",
                      xl: "calc(20% - 24px)",
                    },
                    transition: "all 0.3s ease",
                    position: "relative",
                  }}
                >
                  <MovieCard movie={movie} index={index} type={movie.mediaType === "tv" ? "tvshow" : "movie"} />
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleRemoveFromFavorites({ id: movie.id, mediaType: movie.mediaType })}
                    sx={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      minWidth: "auto",
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      zIndex: 10,
                    }}
                  >
                    X
                  </Button>
                </Box>
              ))}
            </Box>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Box
              sx={{
                py: 8,
                textAlign: "center",
                border: "2px dashed rgba(255,255,255,0.1)",
                borderRadius: "16px",
                p: 6,
                maxWidth: "600px",
                mx: "auto",
              }}
            >
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
                Your list is empty
              </Typography>
              <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>
                Add movies and TV shows to your list from their detail pages. Discover great titles and build your personal
                collection!
              </Typography>
            </Box>
          </motion.div>
        )}
      </Container>
    </AnimatedPage>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Container, Typography, Box, CircularProgress, Button } from "@mui/material"
import { useSelector, useDispatch } from "react-redux"
import { motion } from "framer-motion"
import type { RootState } from "@/redux/store"
import MovieCard from "@/components/MovieCard"
import AnimatedPage from "@/components/AnimatedPage"
import AnimatedText from "@/components/AnimatedText"
import { setMovies, addToFavorites, removeFromFavorites } from "@/redux/features/movieSlice"
import type { Movie } from "@/lib/types"

export default function MyListPage() {
    const favorites = useSelector((state: RootState) => state.movies.favorites)
    const allMovies = useSelector((state: RootState) => state.movies.movies)
    const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([])
    const [loading, setLoading] = useState(true)
    const dispatch = useDispatch()

    useEffect(() => {
        // Load favorites from localStorage on initial render
        const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")

        // Update Redux state with stored favorites
        storedFavorites.forEach((id: number) => {
            if (!favorites.includes(id)) {
                dispatch(addToFavorites(id))
            }
        })

        // If we don't have movies in Redux yet, fetch them
        const fetchMoviesIfNeeded = async () => {
            if (allMovies.length === 0) {
                try {
                    const [popularRes, topRatedRes] = await Promise.all([
                        fetch(
                            `https://api.themoviedb.org/3/movie/popular?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
                        ),
                        fetch(
                            `https://api.themoviedb.org/3/movie/top_rated?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&page=1`,
                        ),
                    ])

                    const [popularData, topRatedData] = await Promise.all([popularRes.json(), topRatedRes.json()])

                    const combinedMovies = [...popularData.results, ...topRatedData.results]
                    // Remove duplicates
                    const uniqueMovies = Array.from(new Map(combinedMovies.map((movie) => [movie.id, movie])).values())

                    dispatch(setMovies(uniqueMovies))
                } catch (error) {
                    console.error("Error fetching movies:", error)
                }
            }
        }

        fetchMoviesIfNeeded()
    }, [dispatch, favorites])

    useEffect(() => {
        // Filter movies that are in favorites
        const movies = allMovies.filter((movie) => favorites.includes(movie.id))

        // If we have favorites but couldn't find the movies in our Redux store,
        // fetch those specific movies
        const fetchMissingMovies = async () => {
            const missingIds = favorites.filter((id) => !allMovies.some((movie) => movie.id === id))

            if (missingIds.length > 0) {
                const missingMovies = await Promise.all(
                    missingIds.map(async (id) => {
                        try {
                            const res = await fetch(
                                `https://api.themoviedb.org/3/movie/${id}?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`,
                            )
                            if (res.ok) {
                                return res.json()
                            }
                            return null
                        } catch (error) {
                            console.error(`Error fetching movie ${id}:`, error)
                            return null
                        }
                    }),
                )

                const validMovies = missingMovies.filter(Boolean)
                if (validMovies.length > 0) {
                    // Add these to our Redux store
                    dispatch(setMovies([...allMovies, ...validMovies]))
                    // Update our local state
                    setFavoriteMovies([...movies, ...validMovies])
                } else {
                    setFavoriteMovies(movies)
                }
            } else {
                setFavoriteMovies(movies)
            }

            setLoading(false)
        }

        fetchMissingMovies()
    }, [favorites, allMovies, dispatch])

    const handleRemoveFromFavorites = (movieId: number) => {
        dispatch(removeFromFavorites(movieId))

        // Update localStorage
        const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
        const updatedFavorites = storedFavorites.filter((id: number) => id !== movieId)
        localStorage.setItem("favorites", JSON.stringify(updatedFavorites))
    }

    const containerVariants = {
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
                                    sm: "flex-start"
                                }
                            }}
                        >
                            {favoriteMovies.map((movie, index) => (
                                <Box
                                    key={movie.id}
                                    sx={{
                                        width: {
                                            xs: "calc(100% - 24px)",
                                            sm: "calc(50% - 24px)",
                                            md: "calc(33.333% - 24px)",
                                            lg: "calc(25% - 24px)",
                                            xl: "calc(20% - 24px)"
                                        },
                                        transition: "all 0.3s ease",
                                        position: "relative"
                                    }}
                                >
                                    <MovieCard movie={movie} index={index} />
                                    <Button
                                        variant="contained"
                                        color="error"
                                        size="small"
                                        onClick={() => handleRemoveFromFavorites(movie.id)}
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
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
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
                                Add movies to your list by clicking the "Add to List" button on movie pages. Discover great movies and
                                build your personal collection!
                            </Typography>
                        </Box>
                    </motion.div>
                )}
            </Container>
        </AnimatedPage>
    )
}
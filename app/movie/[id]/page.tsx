"use client"

import { useState, useEffect } from "react"
import { Container, Typography, Box, Grid, Chip, Rating, Button } from "@mui/material"
import { Add, Favorite } from "@mui/icons-material"
import Image from "next/image"
import { useParams } from "next/navigation"
import AnimatedPage from "@/components/AnimatedPage"
import CastSection from "@/components/CastSection"
import MovieTrailer from "@/components/MovieTrailer"
import WatchProviders from "@/components/WatchProviders"
import SkeletonLoader from "@/components/SkeletonLoader"
import type { Movie } from "@/lib/types"
import { useDispatch, useSelector } from "react-redux"
import { addToFavorites, removeFromFavorites } from "@/redux/features/movieSlice"
import type { RootState } from "@/redux/store"
import { motion } from "framer-motion"
import StreamingSection from "@/components/StreamingSection"

export default function MovieDetailPage() {
    const { id } = useParams()
    const [movie, setMovie] = useState<Movie | null>(null)
    const [loading, setLoading] = useState(true)
    const dispatch = useDispatch()
    const favorites = useSelector((state: RootState) => state.movies.favorites)
    const isFavorite = favorites.includes(Number(id))
    const [isPrivateMode, setIsPrivateMode] = useState(false)

    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/movie/${id}?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&append_to_response=credits,videos,external_ids`,
                    { next: { revalidate: 3600 } },
                )

                if (!res.ok) {
                    throw new Error("Failed to fetch movie details")
                }

                const data = await res.json()
                setMovie(data)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching movie details:", error)
                setLoading(false)
            }
        }

        fetchMovieDetails()
    }, [id])

    useEffect(() => {
        // Check if private mode is enabled in localStorage
        const privateMode = localStorage.getItem("privateMode") === "true"
        setIsPrivateMode(privateMode)
    }, [])

    const handleFavoriteToggle = () => {
        if (movie) {
            if (isFavorite) {
                dispatch(removeFromFavorites(movie.id))
                // Remove from localStorage
                const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
                const updatedFavorites = storedFavorites.filter((favId: number) => favId !== movie.id)
                localStorage.setItem("favorites", JSON.stringify(updatedFavorites))
            } else {
                dispatch(addToFavorites(movie.id))
                // Add to localStorage
                const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
                storedFavorites.push(movie.id)
                localStorage.setItem("favorites", JSON.stringify(storedFavorites))
            }
        }
    }

    if (loading) {
        return (
            <>
                <SkeletonLoader type="detail" />
            </>
        )
    }

    if (!movie) return null

    const backdropUrl = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
        : "/placeholder.svg"

    const posterUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : "/placeholder.svg"

    const director = movie.credits?.crew.find((person) => person.job === "Director")
    const trailer = movie.videos?.results.find((video) => video.type === "Trailer" && video.site === "YouTube")

    return (
        <AnimatedPage>
            {/* Backdrop */}
            <Box
                sx={{
                    position: "relative",
                    height: { xs: "50vh", md: "70vh" },
                    width: "100%",
                    overflow: "hidden",
                }}
            >
                <Box sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0 }}>
                    <motion.div
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, ease: "easeOut" }}
                        style={{ width: "100%", height: "100%", position: "relative" }}
                    >
                        <Image
                            src={backdropUrl || "/placeholder.svg"}
                            alt={movie.title}
                            fill
                            style={{ objectFit: "cover" }}
                            priority
                        />
                    </motion.div>
                    {/* Gradient Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5 }}
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background: "linear-gradient(0deg, #0f1821 0%, rgba(15, 24, 33, 0.7) 50%, rgba(15, 24, 33, 0.4) 100%)",
                            zIndex: 1,
                        }}
                    />
                </Box>
            </Box>

            {/* Movie Details */}
            <Container maxWidth="xl" sx={{ mt: { xs: -20, md: -24 }, position: "relative", zIndex: 2 }}>
                <Grid container spacing={4}>
                    {/* Poster */}
                    <Grid item xs={12} md={3}>
                        <Box
                            sx={{
                                borderRadius: "16px",
                                overflow: "hidden",
                                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)",
                                position: "relative",
                                aspectRatio: "2/3",
                                width: "100%",
                                maxWidth: { xs: "250px", md: "100%" },
                                mx: { xs: "auto", md: 0 },
                            }}
                        >
                            <Image src={posterUrl || "/placeholder.svg"} alt={movie.title} fill style={{ objectFit: "cover" }} />
                        </Box>
                    </Grid>

                    {/* Details */}
                    <Grid item xs={12} md={9}>
                        <Typography
                            variant="h3"
                            component="h1"
                            sx={{
                                fontWeight: "bold",
                                mb: 2,
                                fontSize: { xs: "2rem", md: "2.5rem" },
                            }}
                        >
                            {movie.title} {movie.release_date && `(${new Date(movie.release_date).getFullYear()})`}
                        </Typography>

                        <Box sx={{ display: "flex", alignItems: "center", mb: 3, flexWrap: "wrap", gap: 1 }}>
                            {movie.release_date && (
                                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", mr: 2 }}>
                                    {new Date(movie.release_date).toLocaleDateString()}
                                </Typography>
                            )}

                            {movie.runtime && (
                                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", mr: 2 }}>
                                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                                </Typography>
                            )}

                            <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
                                <Rating
                                    value={movie.vote_average / 2}
                                    precision={0.5}
                                    readOnly
                                    size="small"
                                    sx={{
                                        color: "#1c7a4c",
                                        "& .MuiRating-iconEmpty": {
                                            color: "rgba(255, 255, 255, 0.3)",
                                        },
                                    }}
                                />
                                <Typography variant="body2" sx={{ ml: 1 }}>
                                    {movie.vote_average.toFixed(1)}
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
                            {movie.genres?.map((genre) => (
                                <Chip
                                    key={genre.id}
                                    label={genre.name}
                                    size="small"
                                    sx={{
                                        bgcolor: "rgba(255,255,255,0.1)",
                                        color: "#fff",
                                        "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                                        borderRadius: "8px",
                                        fontWeight: 500,
                                    }}
                                />
                            ))}
                        </Box>

                        {movie.tagline && (
                            <Typography
                                variant="subtitle1"
                                sx={{
                                    fontStyle: "italic",
                                    color: "rgba(255,255,255,0.7)",
                                    mb: 3,
                                    fontSize: "1.1rem",
                                }}
                            >
                                {movie.tagline}
                            </Typography>
                        )}

                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                            Overview
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.7, fontSize: "1rem" }}>
                            {movie.overview}
                        </Typography>

                        <Grid container spacing={2} sx={{ mb: 4 }}>
                            {director && (
                                <Grid item xs={12} sm={4}>
                                    <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                        Director
                                    </Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                        {director.name}
                                    </Typography>
                                </Grid>
                            )}

                            {movie.production_companies && movie.production_companies.length > 0 && (
                                <Grid item xs={12} sm={4}>
                                    <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                        Production
                                    </Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                        {movie.production_companies[0].name}
                                    </Typography>
                                </Grid>
                            )}

                            {movie.budget > 0 && (
                                <Grid item xs={12} sm={4}>
                                    <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                        Budget
                                    </Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                        ${(movie.budget / 1000000).toFixed(1)}M
                                    </Typography>
                                </Grid>
                            )}
                        </Grid>

                        <Box sx={{ display: "flex", gap: 2 }}>
                            {trailer && <MovieTrailer trailer={trailer} />}

                            <Button
                                variant="outlined"
                                startIcon={isFavorite ? <Favorite /> : <Add />}
                                onClick={handleFavoriteToggle}
                                sx={{
                                    color: isFavorite ? "#ff6b6b" : "#fff",
                                    borderColor: isFavorite ? "#ff6b6b" : "#fff",
                                    borderWidth: "2px",
                                    "&:hover": {
                                        borderColor: isFavorite ? "#ff4f4f" : "#1c7a4c",
                                        bgcolor: isFavorite ? "rgba(255, 107, 107, 0.1)" : "rgba(28, 122, 76, 0.1)",
                                        borderWidth: "2px",
                                    },
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: "12px",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    backdropFilter: "blur(10px)",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                {isFavorite ? "Remove from List" : "Add to List"}
                            </Button>
                        </Box>

                        {/* Watch Providers */}
                        <WatchProviders movieId={Number(id)} />
                    </Grid>
                </Grid>

                {/* Cast */}
                {movie.credits?.cast && movie.credits.cast.length > 0 && <CastSection cast={movie.credits.cast.slice(0, 12)} />}

                {/* Streaming Section - Only visible in private mode */}
                {isPrivateMode && movie && (
                    <StreamingSection
                        movieId={Number(id)}
                        imdbId={movie.external_ids?.imdb_id}
                        title={movie.title}
                        type="movie"
                    />
                )}
            </Container>
        </AnimatedPage>
    )
}

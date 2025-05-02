"use client"

import { useState, useEffect } from "react"
import { Box, Typography, Button, Container, useMediaQuery, useTheme } from "@mui/material"
import { PlayArrow, Add, Favorite, ChevronLeft, ChevronRight } from "@mui/icons-material"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import type { Movie } from "@/lib/types"
import AnimatedText from "./AnimatedText"
import { useDispatch, useSelector } from "react-redux"
import { addToFavorites, removeFromFavorites } from "@/redux/features/movieSlice"
import type { RootState } from "@/redux/store"
import MovieTrailer from "./MovieTrailer"
import SkeletonLoader from "./SkeletonLoader"

interface HeroCarouselProps {
    movies: Movie[]
}

const HeroCarousel = ({ movies }: HeroCarouselProps) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("md"))
    const [currentIndex, setCurrentIndex] = useState(0)
    const [trailerOpen, setTrailerOpen] = useState(false)
    const [trailerKey, setTrailerKey] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const dispatch = useDispatch()
    const favorites = useSelector((state: RootState) => state.movies.favorites)

    const currentMovie = movies[currentIndex]
    const isFavorite = currentMovie ? favorites.includes(currentMovie.id) : false

    useEffect(() => {
        // Auto-advance the carousel every 8 seconds
        const interval = setInterval(() => {
            handleNext()
        }, 8000)

        return () => clearInterval(interval)
    }, [currentIndex, movies.length])

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? movies.length - 1 : prevIndex - 1))
    }

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex === movies.length - 1 ? 0 : prevIndex + 1))
    }

    const handleTrailerClick = async () => {
        if (!currentMovie) return

        setIsLoading(true)
        try {
            const res = await fetch(
                `https://api.themoviedb.org/3/movie/${currentMovie.id}/videos?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`,
            )

            if (!res.ok) {
                throw new Error("Failed to fetch trailer")
            }

            const data = await res.json()
            const trailer = data.results.find((video: any) => video.type === "Trailer" && video.site === "YouTube")

            if (trailer) {
                setTrailerKey(trailer.key)
                setTrailerOpen(true)
            } else {
                alert("No trailer available for this movie")
            }
        } catch (error) {
            console.error("Error fetching trailer:", error)
            alert("Failed to load trailer")
        } finally {
            setIsLoading(false)
        }
    }

    const handleFavoriteToggle = () => {
        if (!currentMovie) return

        if (isFavorite) {
            dispatch(removeFromFavorites(currentMovie.id))
            // Remove from localStorage
            const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
            const updatedFavorites = storedFavorites.filter((id: number) => id !== currentMovie.id)
            localStorage.setItem("favorites", JSON.stringify(updatedFavorites))
        } else {
            dispatch(addToFavorites(currentMovie.id))
            // Add to localStorage
            const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
            storedFavorites.push(currentMovie.id)
            localStorage.setItem("favorites", JSON.stringify(storedFavorites))
        }
    }

    if (!movies.length) {
        return <SkeletonLoader type="hero" />
    }

    if (!currentMovie) return null

    const backdropUrl = `https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`
    const releaseYear = currentMovie.release_date ? new Date(currentMovie.release_date).getFullYear() : ""

    return (
        <Box
            sx={{
                position: "relative",
                height: { xs: "80vh", md: "90vh" },
                width: "100%",
                overflow: "hidden",
                mb: 4,
            }}
        >
            {/* Navigation Buttons */}
            <Box
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: 0,
                    right: 0,
                    display: "flex",
                    justifyContent: "space-between",
                    px: { xs: 2, md: 4 },
                    transform: "translateY(-50%)",
                    zIndex: 10,
                }}
            >
                <Button
                    onClick={handlePrev}
                    sx={{
                        minWidth: "auto",
                        width: { xs: "40px", md: "50px" },
                        height: { xs: "40px", md: "50px" },
                        borderRadius: "50%",
                        bgcolor: "rgba(0,0,0,0.5)",
                        color: "#fff",
                        "&:hover": {
                            bgcolor: "rgba(28, 122, 76, 0.8)",
                        },
                    }}
                >
                    <ChevronLeft />
                </Button>
                <Button
                    onClick={handleNext}
                    sx={{
                        minWidth: "auto",
                        width: { xs: "40px", md: "50px" },
                        height: { xs: "40px", md: "50px" },
                        borderRadius: "50%",
                        bgcolor: "rgba(0,0,0,0.5)",
                        color: "#fff",
                        "&:hover": {
                            bgcolor: "rgba(28, 122, 76, 0.8)",
                        },
                    }}
                >
                    <ChevronRight />
                </Button>
            </Box>

            {/* Indicators */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: { xs: "20px", md: "30px" },
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: 1,
                    zIndex: 10,
                }}
            >
                {movies.map((_, index) => (
                    <Box
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        sx={{
                            width: "10px",
                            height: "10px",
                            borderRadius: "50%",
                            bgcolor: index === currentIndex ? "#1c7a4c" : "rgba(255,255,255,0.5)",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            "&:hover": {
                                bgcolor: index === currentIndex ? "#1c7a4c" : "rgba(255,255,255,0.8)",
                            },
                        }}
                    />
                ))}
            </Box>

            {/* Backdrop Image with Parallax Effect */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentMovie.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        zIndex: 0,
                    }}
                >
                    <motion.div
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, ease: "easeOut" }}
                        style={{ width: "100%", height: "100%", position: "relative" }}
                    >
                        <Image
                            src={backdropUrl || "/placeholder.svg"}
                            alt={currentMovie.title}
                            fill
                            style={{ objectFit: "cover" }}
                            priority
                        />
                    </motion.div>

                    {/* Gradient Overlay with Animation */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background:
                                "linear-gradient(0deg, #0f1821 0%, rgba(15, 24, 33, 0.7) 50%, rgba(15, 24, 33, 0.4) 100%)",
                            zIndex: 1,
                        }}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <Container
                maxWidth="xl"
                sx={{
                    position: "relative",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    pb: { xs: 6, md: 10 },
                    zIndex: 2,
                }}
            >
                <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                        color: "#fff",
                        fontWeight: "bold",
                        fontSize: { xs: "2rem", sm: "3rem", md: "4.5rem" },
                        mb: 2,
                        maxWidth: { md: "60%" },
                        textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                        lineHeight: 1.1,
                    }}
                >
                    {`${currentMovie.title} ${releaseYear ? `(${releaseYear})` : ""}`}
                </Typography>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={`overview-${currentMovie.id}`}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Typography
                            variant="body1"
                            sx={{
                                color: "#fff",
                                mb: 4,
                                maxWidth: { md: "50%" },
                                display: "-webkit-box",
                                WebkitLineClamp: isMobile ? 3 : 4,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                fontSize: { xs: "1rem", md: "1.1rem" },
                                lineHeight: 1.6,
                                textShadow: "0 1px 3px rgba(0,0,0,0.3)",
                            }}
                        >
                            {currentMovie.overview}
                        </Typography>
                    </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={`buttons-${currentMovie.id}`}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <Box sx={{ display: "flex", gap: 2 }}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<PlayArrow />}
                                    onClick={handleTrailerClick}
                                    disabled={isLoading}
                                    sx={{
                                        bgcolor: "#1c7a4c",
                                        "&:hover": {
                                            bgcolor: "#156a3f",
                                        },
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: "12px",
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        boxShadow: "0 4px 20px rgba(28, 122, 76, 0.4)",
                                        transition: "all 0.3s ease",
                                    }}
                                >
                                    Watch Trailer
                                </Button>
                            </motion.div>

                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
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
                            </motion.div>
                        </Box>
                    </motion.div>
                </AnimatePresence>
            </Container>

            {/* Trailer Dialog */}
            {trailerKey && (
                <MovieTrailer trailer={currentMovie.title} />
            )}
        </Box>
    )
}

export default HeroCarousel

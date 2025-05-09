"use client"

import { useState, useEffect } from "react"
import { Box, Typography, Container, useMediaQuery, useTheme } from "@mui/material"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import type { Movie } from "@/lib/types"
import SkeletonLoader from "./SkeletonLoader"

interface HeroCarouselProps {
    movies: Movie[]
}

const HeroCarousel = ({ movies }: HeroCarouselProps) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("md"))
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isLoading, setIsLoading] = useState(false)

    const currentMovie = movies[currentIndex]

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
                cursor: "pointer",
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
                <motion.button
                    onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handlePrev()
                    }}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(28, 122, 76, 0.8)" }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                        minWidth: "auto",
                        width: isMobile ? 40 : 50,
                        height: isMobile ? 40 : 50,
                        borderRadius: "50%",
                        backgroundColor: "rgba(0,0,0,0.5)",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <ChevronLeft />
                </motion.button>
                <motion.button
                    onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handleNext()
                    }}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(28, 122, 76, 0.8)" }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                        minWidth: "auto",
                        width: isMobile ? 40 : 50,
                        height: isMobile ? 40 : 50,
                        borderRadius: "50%",
                        backgroundColor: "rgba(0,0,0,0.5)",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <ChevronRight />
                </motion.button>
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
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            setCurrentIndex(index)
                        }}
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

            {/* Clickable Link to Movie Detail */}
            <Link href={`/movie/${currentMovie.id}`} style={{ textDecoration: "none" }}>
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
                                background: "linear-gradient(0deg, #0f1821 0%, rgba(15, 24, 33, 0.7) 50%, rgba(15, 24, 33, 0.4) 100%)",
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
                </Container>
            </Link>
        </Box>
    )
}

export default HeroCarousel

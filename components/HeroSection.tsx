"use client"

import { useState } from "react"
import {
  Box,
  Typography,
  Button,
  Container,
  useMediaQuery,
  useTheme,
  Dialog,
  DialogContent,
  IconButton,
} from "@mui/material"
import { PlayArrow, Add, Close, Favorite } from "@mui/icons-material"
import { motion } from "framer-motion"
import Image from "next/image"
import type { Movie } from "@/lib/types"
import AnimatedText from "./AnimatedText"
import { useDispatch, useSelector } from "react-redux"
import { addToFavorites, removeFromFavorites } from "@/redux/features/movieSlice"
import type { RootState } from "@/redux/store"

interface HeroSectionProps {
  movie: Movie
}

const HeroSection = ({ movie }: HeroSectionProps) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const [trailerOpen, setTrailerOpen] = useState(false)
  const dispatch = useDispatch()
  const favorites = useSelector((state: RootState) => state.movies.favorites)
  const isFavorite = favorites.includes(movie.id)

  if (!movie) return null

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : ""

  const handleTrailerClick = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`,
      )

      if (!res.ok) {
        throw new Error("Failed to fetch trailer")
      }

      const data = await res.json()
      const trailer = data.results.find((video: any) => video.type === "Trailer" && video.site === "YouTube")

      if (trailer) {
        setTrailerOpen(true)
      } else {
        alert("No trailer available for this movie")
      }
    } catch (error) {
      console.error("Error fetching trailer:", error)
      alert("Failed to load trailer")
    }
  }

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch(removeFromFavorites(movie.id))
      // Remove from localStorage
      const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
      const updatedFavorites = storedFavorites.filter((id: number) => id !== movie.id)
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites))
    } else {
      dispatch(addToFavorites(movie.id))
      // Add to localStorage
      const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
      storedFavorites.push(movie.id)
      localStorage.setItem("favorites", JSON.stringify(storedFavorites))
    }
  }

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
      {/* Backdrop Image with Parallax Effect */}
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

        {/* Gradient Overlay with Animation */}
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
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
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
            <AnimatedText text={`${movie.title} ${releaseYear ? `(${releaseYear})` : ""}`} />
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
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
            {movie.overview}
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Box sx={{ display: "flex", gap: 2 }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="contained"
                startIcon={<PlayArrow />}
                onClick={handleTrailerClick}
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
      </Container>

      {/* Trailer Dialog */}
      <Dialog
        open={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          style: {
            backgroundColor: "transparent",
            boxShadow: "none",
            overflow: "hidden",
          },
        }}
      >
        <DialogContent sx={{ p: 0, position: "relative", overflow: "hidden", bgcolor: "transparent" }}>
          <IconButton
            onClick={() => setTrailerOpen(false)}
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              bgcolor: "rgba(0,0,0,0.5)",
              color: "#fff",
              zIndex: 10,
              "&:hover": {
                bgcolor: "rgba(0,0,0,0.7)",
              },
            }}
          >
            <Close />
          </IconButton>
          <Box sx={{ position: "relative", paddingTop: "56.25%", width: "100%" }}>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${
                movie.videos?.results.find((video: any) => video.type === "Trailer" && video.site === "YouTube")?.key ||
                ""
              }?autoplay=1`}
              title={`${movie.title} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  )
}

export default HeroSection

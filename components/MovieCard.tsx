"use client";

import type React from "react";

import { useState } from "react";
import { Typography, Box, Rating } from "@mui/material";
import { styled } from "@mui/material/styles";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, Play } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToFavorites,
  removeFromFavorites,
} from "@/redux/features/movieSlice";
import type { RootState } from "@/redux/store";

interface MovieCardProps {
  movie: {
    id: number;
    title: string;
    poster_path: string | null;
    vote_average: number;
    release_date: string;
  };
  index?: number;
  type?: "movie" | "tvshow";
}

const StyledCard = styled(motion.div)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "rgba(15, 24, 33, 0.7)",
  backdropFilter: "blur(10px)",
  borderRadius: "16px",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  transition: "all 0.3s ease-in-out",
}));

const StyledCardMedia = styled(Box)({
  position: "relative",
  height: 0,
  paddingTop: "150%", // 2:3 aspect ratio
  overflow: "hidden",
});

const GlassOverlay = styled(motion.div)({
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  background: "rgba(15, 24, 33, 0.85)",
  backdropFilter: "blur(8px)",
  padding: "16px",
  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
});

const ActionButton = styled(motion.button)({
  background: "rgba(255, 255, 255, 0.1)",
  border: "none",
  borderRadius: "50%",
  width: "40px",
  height: "40px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  color: "#fff",
  backdropFilter: "blur(5px)",
});

const MovieCard = ({ movie, index = 0, type = "movie" }: MovieCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.movies.favorites);
  const isFavorite = favorites.includes(movie.id);

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/placeholder.svg";

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "";

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isFavorite) {
      dispatch(removeFromFavorites(movie.id));
      // Remove from localStorage
      const storedFavorites = JSON.parse(
        localStorage.getItem("favorites") || "[]",
      );
      const updatedFavorites = storedFavorites.filter(
        (id: number) => id !== movie.id,
      );
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    } else {
      dispatch(addToFavorites(movie.id));
      // Add to localStorage
      const storedFavorites = JSON.parse(
        localStorage.getItem("favorites") || "[]",
      );
      storedFavorites.push(movie.id);
      localStorage.setItem("favorites", JSON.stringify(storedFavorites));
    }
  };

  return (
    <Link href={`/${type}/${movie.id}`} style={{ textDecoration: "none" }}>
      <StyledCard
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: index * 0.1, // Staggered animation
        }}
        whileHover={{
          y: -10,
          boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.5)",
        }}
      >
        <StyledCardMedia>
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            animate={{
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.4 }}
          />

          {/* Hover overlay with actions */}
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(15, 24, 33, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3, type: "spring" }}
            >
              <ActionButton
                whileHover={{
                  scale: 1.1,
                  background: "rgba(28, 122, 76, 0.8)",
                }}
                whileTap={{ scale: 0.9 }}
              >
                <Play size={20} />
              </ActionButton>
            </motion.div>
          </motion.div>

          {/* Rating badge */}
          <motion.div
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              background: "rgba(28, 122, 76, 0.9)",
              borderRadius: "8px",
              padding: "4px 8px",
              display: "flex",
              alignItems: "center",
              backdropFilter: "blur(4px)",
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.3 }}
          >
            <Typography
              variant="body2"
              sx={{ fontWeight: "bold", color: "#fff" }}
            >
              {movie.vote_average.toFixed(1)}
            </Typography>
          </motion.div>
        </StyledCardMedia>

        <GlassOverlay
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
        >
          <Typography
            variant="h6"
            component="div"
            sx={{
              color: "#fff",
              fontWeight: "bold",
              fontSize: "0.95rem",
              mb: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {movie.title} {releaseYear && `(${releaseYear})`}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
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
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              style={{
                cursor: "pointer",
                color: isFavorite ? "#ff6b6b" : "inherit",
              }}
              onClick={handleFavoriteToggle}
            >
              <Heart size={18} fill={isFavorite ? "#ff6b6b" : "none"} />
            </motion.div>
          </Box>
        </GlassOverlay>
      </StyledCard>
    </Link>
  );
};

export default MovieCard;

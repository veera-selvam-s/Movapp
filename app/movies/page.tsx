"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from "@mui/material";
import { motion } from "framer-motion";
import MovieCard from "@/components/MovieCard";
import AnimatedPage from "@/components/AnimatedPage";
import AnimatedText from "@/components/AnimatedText";
import type { Movie } from "@/lib/types";

type SortOption =
  | "popularity.desc"
  | "vote_average.desc"
  | "release_date.desc"
  | "revenue.desc";
type FilterOption =
  | "all"
  | "now_playing"
  | "popular"
  | "top_rated"
  | "upcoming";

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState<FilterOption>("popular");
  const [sortBy, setSortBy] = useState<SortOption>("popularity.desc");
  const [totalPages, setTotalPages] = useState(1);

  const API_KEY = "813e4d6e9a0fa4f3d4ee41fc05061863";

  const fetchMovies = useCallback(
    async (pageNum: number, reset = false) => {
      try {
        setLoading(true);
        let url: string;

        if (filter === "all") {
          url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=en-US&page=${pageNum}&sort_by=${sortBy}`;
        } else {
          url = `https://api.themoviedb.org/3/movie/${filter}?api_key=${API_KEY}&language=en-US&page=${pageNum}`;
        }

        const res = await fetch(url);
        const data = await res.json();

        if (data.results) {
          if (reset) {
            setMovies(data.results);
          } else {
            setMovies((prev) => {
              const existingIds = new Set(prev.map((m) => m.id));
              const newMovies = data.results.filter(
                (m: Movie) => !existingIds.has(m.id),
              );
              return [...prev, ...newMovies];
            });
          }
          setTotalPages(data.total_pages || 1);
          setHasMore(pageNum < (data.total_pages || 1));
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    },
    [filter, sortBy],
  );

  useEffect(() => {
    setPage(1);
    fetchMovies(1, true);
  }, [filter, sortBy, fetchMovies]);

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchMovies(nextPage);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <AnimatedPage>
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            mb: 4,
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
          <AnimatedText text="Movies" />
        </Typography>

        {/* Filters */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl
              fullWidth
              size="small"
              sx={{ bgcolor: "rgba(255,255,255,0.05)", borderRadius: 1 }}
            >
              <InputLabel sx={{ color: "rgba(255,255,255,0.7)" }}>
                Category
              </InputLabel>
              <Select
                value={filter}
                label="Category"
                onChange={(e) => setFilter(e.target.value as FilterOption)}
                sx={{ color: "#fff" }}
              >
                <MenuItem value="popular">Popular</MenuItem>
                <MenuItem value="now_playing">Now Playing</MenuItem>
                <MenuItem value="top_rated">Top Rated</MenuItem>
                <MenuItem value="upcoming">Upcoming</MenuItem>
                <MenuItem value="all">All Movies</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          {filter === "all" && (
            <Grid item xs={12} sm={6} md={3}>
              <FormControl
                fullWidth
                size="small"
                sx={{ bgcolor: "rgba(255,255,255,0.05)", borderRadius: 1 }}
              >
                <InputLabel sx={{ color: "rgba(255,255,255,0.7)" }}>
                  Sort By
                </InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  sx={{ color: "#fff" }}
                >
                  <MenuItem value="popularity.desc">Popularity</MenuItem>
                  <MenuItem value="vote_average.desc">Rating</MenuItem>
                  <MenuItem value="release_date.desc">Release Date</MenuItem>
                  <MenuItem value="revenue.desc">Revenue</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          )}
        </Grid>

        {movies.length > 0 ? (
          <>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                justifyContent: "flex-start",
              }}
            >
              {movies.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  variants={itemVariants}
                  style={{
                    width: "100%",
                    maxWidth: "calc(20% - 24px)",
                    flex: "1 1 calc(20% - 24px)",
                    minWidth: "200px",
                  }}
                >
                  <MovieCard movie={movie} index={index} />
                </motion.div>
              ))}
            </motion.div>

            {hasMore && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                <Button
                  variant="contained"
                  onClick={loadMore}
                  disabled={loading}
                  sx={{
                    bgcolor: "#1c7a4c",
                    "&:hover": { bgcolor: "#145a38" },
                    px: 4,
                    py: 1.5,
                    borderRadius: "12px",
                    fontWeight: "bold",
                  }}
                >
                  {loading ? (
                    <CircularProgress size={24} sx={{ color: "#fff" }} />
                  ) : (
                    `Load More (${page} / ${totalPages})`
                  )}
                </Button>
              </Box>
            )}
          </>
        ) : loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: "#1c7a4c" }} />
          </Box>
        ) : (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.7)" }}>
              No movies found
            </Typography>
          </Box>
        )}
      </Container>
    </AnimatedPage>
  );
}

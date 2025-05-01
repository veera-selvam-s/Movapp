"use client"

import { useState, useEffect } from "react"
import { Container, Typography, Box, Grid, CircularProgress } from "@mui/material"
import type { Movie } from "@/lib/types"
import MovieCard from "@/components/MovieCard"
import Navbar from "@/components/Navbar"
import AnimatedPage from "@/components/AnimatedPage"
import AnimatedText from "@/components/AnimatedText"
import { useSearchParams } from "next/navigation"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("query") || ""
  const [movies, setMovies] = useState<Movie[]>([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const searchMovies = async () => {
      if (!query) {
        setMovies([])
        setTotalResults(0)
        return
      }

      setLoading(true)
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&query=${query}&page=1&include_adult=false`,
        )

        if (!res.ok) {
          throw new Error("Failed to fetch search results")
        }

        const data = await res.json()
        setMovies(data.results)
        setTotalResults(data.total_results)
        setLoading(false)
      } catch (error) {
        console.error("Error searching movies:", error)
        setLoading(false)
      }
    }

    searchMovies()
  }, [query])

  return (
    <Box sx={{ bgcolor: "#0f1821", minHeight: "100vh", color: "#fff" }}>
      <Navbar />
      <AnimatedPage>
        <Container maxWidth="xl" sx={{ py: 6 }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              mb: 2,
              fontWeight: "bold",
              position: "relative",
              display: "inline-block",
              "&:after": {
                content: '""',
                position: "absolute",
                bottom: "-10px",
                left: 0,
                width: "80px",
                height: "4px",
                backgroundColor: "#1c7a4c",
                borderRadius: "2px",
              },
            }}
          >
            <AnimatedText text={query ? `Search Results for "${query}"` : "Search Movies"} />
          </Typography>

          {query && (
            <Typography variant="body1" sx={{ mb: 4, color: "rgba(255,255,255,0.7)", mt: 4 }}>
              <AnimatedText text={`Found ${totalResults} results`} delay={0.3} />
            </Typography>
          )}

          {!query && (
            <Typography variant="body1" sx={{ mb: 4, mt: 4 }}>
              <AnimatedText text="Enter a search term to find movies" delay={0.3} />
            </Typography>
          )}

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "50vh" }}>
              <CircularProgress sx={{ color: "#1c7a4c" }} />
            </Box>
          ) : (
            <>
              {movies.length > 0 ? (
                <Grid container spacing={3}>
                  {movies.map((movie, index) => (
                    <Grid item key={movie.id} xs={6} sm={4} md={3} lg={2.4}>
                      <MovieCard movie={movie} index={index} />
                    </Grid>
                  ))}
                </Grid>
              ) : query ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "300px",
                    flexDirection: "column",
                    textAlign: "center",
                    p: 4,
                    border: "1px dashed rgba(255,255,255,0.2)",
                    borderRadius: "16px",
                    mt: 4,
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    No results found for "{query}"
                  </Typography>
                  <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.7)" }}>
                    Try a different search term or browse our movie categories
                  </Typography>
                </Box>
              ) : null}
            </>
          )}
        </Container>
      </AnimatedPage>
    </Box>
  )
}

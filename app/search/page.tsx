"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Container, Typography, Box, Pagination, Button, Chip } from "@mui/material"
import { Sort, ArrowUpward, ArrowDownward } from "@mui/icons-material"
import type { Movie } from "@/lib/types"
import MovieCard from "@/components/MovieCard"
import AnimatedPage from "@/components/AnimatedPage"
import AnimatedText from "@/components/AnimatedText"
import SkeletonLoader from "@/components/SkeletonLoader"
import { useSearchParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"

type SortOption = {
  label: string
  value: string
  icon?: React.ReactNode
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get("query") || ""
  const currentPage = Number.parseInt(searchParams.get("page") || "1")
  const sortBy = searchParams.get("sort") || "popularity.desc"

  const [movies, setMovies] = useState<Movie[]>([])
  const [totalResults, setTotalResults] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(false)
  const [showSortOptions, setShowSortOptions] = useState(false)

  const sortOptions: SortOption[] = [
    { label: "Popularity", value: "popularity.desc", icon: <ArrowDownward fontSize="small" /> },
    { label: "Popularity", value: "popularity.asc", icon: <ArrowUpward fontSize="small" /> },
    { label: "Rating", value: "vote_average.desc", icon: <ArrowDownward fontSize="small" /> },
    { label: "Rating", value: "vote_average.asc", icon: <ArrowUpward fontSize="small" /> },
    { label: "Release Date", value: "release_date.desc", icon: <ArrowDownward fontSize="small" /> },
    { label: "Release Date", value: "release_date.asc", icon: <ArrowUpward fontSize="small" /> },
    { label: "Title (A-Z)", value: "title.asc", icon: <ArrowUpward fontSize="small" /> },
    { label: "Title (Z-A)", value: "title.desc", icon: <ArrowDownward fontSize="small" /> },
  ]

  const getCurrentSortLabel = () => {
    const option = sortOptions.find((opt) => opt.value === sortBy)
    if (!option) return "Sort by"

    const direction = sortBy.endsWith(".asc") ? "Ascending" : "Descending"
    return `${option.label} (${direction})`
  }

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
            `https://api.themoviedb.org/3/search/movie?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&query=${query}&page=${currentPage}&include_adult=false&sort_by=${sortBy}`,
        )

        if (!res.ok) {
          throw new Error("Failed to fetch search results")
        }

        const data = await res.json()
        setMovies(data.results)
        setTotalResults(data.total_results)
        setTotalPages(data.total_pages > 500 ? 500 : data.total_pages) // API has max of 500 pages
        setLoading(false)
      } catch (error) {
        console.error("Error searching movies:", error)
        setLoading(false)
      }
    }

    searchMovies()
  }, [query, currentPage, sortBy])

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    router.push(`/search?${params.toString()}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSortChange = (newSortBy: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("sort", newSortBy)
    params.set("page", "1") // Reset to page 1 when changing sort
    router.push(`/search?${params.toString()}`)
    setShowSortOptions(false)
  }

  return (
      <AnimatedPage>
        <Container maxWidth="xl" sx={{ py: 6 }}>
          <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                mb: 6,
                flexWrap: "wrap",
                gap: 2,
              }}
          >
            <Box>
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
                <AnimatedText text={query ? `Results for "${query}"` : "Search Movies"} />
              </Typography>

              {query && (
                  <Typography variant="body1" sx={{ mb: 4, color: "rgba(255,255,255,0.7)", mt: 4 }}>
                    <AnimatedText text={`Found ${totalResults} results`} delay={0.3} />
                  </Typography>
              )}
            </Box>

            {movies.length > 0 && (
                <Box sx={{ position: "relative" }}>
                  <Button
                      variant="outlined"
                      startIcon={<Sort />}
                      onClick={() => setShowSortOptions(!showSortOptions)}
                      sx={{
                        color: "#fff",
                        borderColor: "rgba(255,255,255,0.3)",
                        "&:hover": {
                          borderColor: "#1c7a4c",
                          backgroundColor: "rgba(28, 122, 76, 0.1)",
                        },
                        borderRadius: "10px",
                        textTransform: "none",
                      }}
                  >
                    {getCurrentSortLabel()}
                  </Button>

                  {showSortOptions && (
                      <motion.div
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          style={{
                            position: "absolute",
                            top: "calc(100% + 8px)",
                            right: 0,
                            zIndex: 10,
                            backgroundColor: "rgba(15, 24, 33, 0.95)",
                            backdropFilter: "blur(10px)",
                            borderRadius: "12px",
                            width: 220,
                            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            padding: "8px",
                          }}
                      >
                        {sortOptions.map((option) => (
                            <Box
                                key={option.value}
                                onClick={() => handleSortChange(option.value)}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  padding: "8px 12px",
                                  cursor: "pointer",
                                  borderRadius: "8px",
                                  fontSize: "0.9rem",
                                  color: sortBy === option.value ? "#1c7a4c" : "rgba(255,255,255,0.9)",
                                  backgroundColor: sortBy === option.value ? "rgba(28, 122, 76, 0.1)" : "transparent",
                                  fontWeight: sortBy === option.value ? 600 : 400,
                                  "&:hover": {
                                    backgroundColor: "rgba(255,255,255,0.1)",
                                  },
                                }}
                            >
                              <Box sx={{ flex: 1 }}>{option.label}</Box>
                              {option.icon}
                            </Box>
                        ))}
                      </motion.div>
                  )}
                </Box>
            )}
          </Box>

          {!query && (
              <Typography variant="body1" sx={{ mb: 4, mt: 4 }}>
                <AnimatedText text="Enter a search term to find movies" delay={0.3} />
              </Typography>
          )}

          {loading && currentPage === 1 ? (
              <SkeletonLoader type="grid" count={12} />
          ) : (
              <>
                {movies.length > 0 ? (
                    <>
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                        <Box
                            sx={{
                              display: "grid",
                              gridTemplateColumns: {
                                xs: "repeat(1, 1fr)",
                                sm: "repeat(2, 1fr)",
                                md: "repeat(3, 1fr)",
                                lg: "repeat(4, 1fr)",
                                xl: "repeat(5, 1fr)",
                              },
                              gap: 3,
                            }}
                        >
                          {movies.map((movie, index) => (
                              <Box key={movie.id}>
                                <MovieCard movie={movie} index={index} />
                              </Box>
                          ))}
                        </Box>
                      </motion.div>

                      {totalPages > 1 && (
                          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                            <Pagination
                                count={totalPages}
                                page={currentPage}
                                onChange={handlePageChange}
                                color="primary"
                                size="large"
                                showFirstButton
                                showLastButton
                                sx={{
                                  "& .MuiPaginationItem-root": {
                                    color: "#fff",
                                    fontSize: "1rem",
                                    transition: "all 0.2s ease",
                                  },
                                  "& .Mui-selected": {
                                    bgcolor: "rgba(28, 122, 76, 0.8) !important",
                                    fontWeight: "bold",
                                  },
                                  "& .MuiPaginationItem-page:hover": {
                                    bgcolor: "rgba(255, 255, 255, 0.1)",
                                  },
                                }}
                            />
                          </Box>
                      )}
                    </>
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
                      <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.7)", mb: 3 }}>
                        Try a different search term or browse our movie categories
                      </Typography>
                      <Chip
                          label="Popular Movies"
                          component="a"
                          href="/movies"
                          clickable
                          sx={{
                            backgroundColor: "#1c7a4c",
                            color: "white",
                            fontWeight: 500,
                            "&:hover": {
                              backgroundColor: "#156a3f",
                            },
                          }}
                      />
                    </Box>
                ) : null}
              </>
          )}
        </Container>
      </AnimatedPage>
  )
}

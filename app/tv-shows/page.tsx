"use client"

import { useState, useEffect } from "react"
import { Container, Typography, Box, CircularProgress } from "@mui/material"
import Navbar from "@/components/Navbar"
import MovieCard from "@/components/MovieCard"
import TVShowFilters from "@/components/TVShowFilters"
import MoviePagination from "@/components/MoviePagination"
import AnimatedPage from "@/components/AnimatedPage"
import AnimatedText from "@/components/AnimatedText"
import type { TVShow } from "@/lib/types"
import { useSearchParams, useRouter } from "next/navigation"

export default function TVShowsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [tvShows, setTvShows] = useState<any[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)

  const sortBy = searchParams.get("sort") || "popularity.desc"
  const page = Number.parseInt(searchParams.get("page") || "1")

  useEffect(() => {
    const fetchTVShows = async () => {
      setLoading(true)
      try {
        const res = await fetch(
            `https://api.themoviedb.org/3/discover/tv?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&sort_by=${sortBy}&include_adult=false&include_null_first_air_dates=false&page=${page}`,
        )

        if (!res.ok) {
          throw new Error("Failed to fetch TV shows")
        }

        const data = await res.json()

        // Transform TV show data to match movie data structure for MovieCard
        const formattedShows = data.results.map((show: TVShow) => ({
          id: show.id,
          title: show.name,
          poster_path: show.poster_path,
          vote_average: show.vote_average,
          release_date: show.first_air_date,
        }))

        setTvShows(formattedShows)
        setTotalPages(Math.min(data.total_pages, 500)) // TMDB API limits to 500 pages
        setLoading(false)
      } catch (error) {
        console.error("Error fetching TV shows:", error)
        setLoading(false)
      }
    }

    fetchTVShows()
  }, [sortBy, page])

  const handleSortChange = (newSortBy: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("sort", newSortBy)
    params.set("page", "1") // Reset to page 1 when changing sort
    router.push(`/tv-shows?${params.toString()}`)
  }

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", newPage.toString())
    router.push(`/tv-shows?${params.toString()}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
        <AnimatedPage>
          <Container maxWidth="xl" sx={{ py: 6 }}>
            <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 6,
                  flexWrap: "wrap",
                  gap: 2,
                }}
            >
              <Typography
                  variant="h4"
                  component="h1"
                  sx={{
                    fontWeight: "bold",
                    position: "relative",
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
                <AnimatedText text="Explore TV Shows" />
              </Typography>

              <TVShowFilters currentSort={sortBy} onSortChange={handleSortChange} />
            </Box>

            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "50vh" }}>
                  <CircularProgress sx={{ color: "#1c7a4c" }} />
                </Box>
            ) : (
                <>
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
                    {tvShows.map((show, index) => (
                        <Box
                            key={show.id}
                            sx={{
                              width: {
                                xs: "calc(100% - 24px)",
                                sm: "calc(50% - 24px)",
                                md: "calc(33.333% - 24px)",
                                lg: "calc(25% - 24px)",
                                xl: "calc(20% - 24px)"
                              },
                              transition: "all 0.3s ease"
                            }}
                        >
                          <MovieCard movie={show} index={index} />
                        </Box>
                    ))}
                  </Box>

                  <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                    <MoviePagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
                  </Box>
                </>
            )}
          </Container>
        </AnimatedPage>
  )
}
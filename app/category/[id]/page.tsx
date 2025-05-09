"use client"

import { useState, useEffect } from "react"
import { Container, Typography, Box, CircularProgress } from "@mui/material"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import MovieCard from "@/components/MovieCard"
import MovieFilters from "@/components/MovieFilters"
import MoviePagination from "@/components/MoviePagination"
import AnimatedPage from "@/components/AnimatedPage"
import AnimatedText from "@/components/AnimatedText"
import SkeletonLoader from "@/components/SkeletonLoader"
import type { Movie } from "@/lib/types"

export default function CategoryPage() {
    const { id } = useParams()
    const searchParams = useSearchParams()
    const router = useRouter()
    const [movies, setMovies] = useState<Movie[]>([])
    const [genreName, setGenreName] = useState("")
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(true)

    const sortBy = searchParams.get("sort") || "popularity.desc"
    const page = Number.parseInt(searchParams.get("page") || "1")

    useEffect(() => {
        const fetchGenreName = async () => {
            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/genre/movie/list?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`,
                )

                if (!res.ok) {
                    throw new Error("Failed to fetch genres")
                }

                const data = await res.json()
                const genre = data.genres.find((g: any) => g.id.toString() === id)
                setGenreName(genre?.name || "Category")
            } catch (error) {
                console.error("Error fetching genre name:", error)
            }
        }

        fetchGenreName()
    }, [id])

    useEffect(() => {
        const fetchMoviesByGenre = async () => {
            setLoading(true)
            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/discover/movie?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&sort_by=${sortBy}&include_adult=false&include_video=false&page=${page}&with_genres=${id}`,
                )

                if (!res.ok) {
                    throw new Error("Failed to fetch movies by genre")
                }

                const data = await res.json()
                setMovies(data.results)
                setTotalPages(Math.min(data.total_pages, 500)) // TMDB API limits to 500 pages
                setLoading(false)
            } catch (error) {
                console.error("Error fetching movies by genre:", error)
                setLoading(false)
            }
        }

        fetchMoviesByGenre()
    }, [id, sortBy, page])

    const handleSortChange = (newSortBy: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set("sort", newSortBy)
        params.set("page", "1") // Reset to page 1 when changing sort
        router.push(`/category/${id}?${params.toString()}`)
    }

    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set("page", newPage.toString())
        router.push(`/category/${id}?${params.toString()}`)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <AnimatedPage>
            <Container maxWidth="xl" sx={{ py: 6 }}>
                {loading && page === 1 ? (
                    <>
                        <Box sx={{ mb: 6, display: "flex", justifyContent: "space-between" }}>
                            <Box>
                                <SkeletonLoader type="text" width={300} height={50} />
                            </Box>
                            <Box>
                                <SkeletonLoader type="text" width={150} height={40} />
                            </Box>
                        </Box>
                        <SkeletonLoader type="grid" count={20} />
                    </>
                ) : (
                    <>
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
                                <AnimatedText text={genreName} />
                            </Typography>

                            <MovieFilters currentSort={sortBy} onSortChange={handleSortChange} />
                        </Box>

                        {loading ? (
                            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "50vh" }}>
                                <CircularProgress sx={{ color: "#1c7a4c" }} />
                            </Box>
                        ) : (
                            <>
                                {movies.length > 0 ? (
                                    <>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                flexWrap: "wrap",
                                                gap: 3,
                                                justifyContent: {
                                                    xs: "center",
                                                    sm: "flex-start",
                                                },
                                            }}
                                        >
                                            {movies.map((movie, index) => (
                                                <Box
                                                    key={movie.id}
                                                    sx={{
                                                        width: {
                                                            xs: "calc(100% - 24px)",
                                                            sm: "calc(50% - 24px)",
                                                            md: "calc(33.333% - 24px)",
                                                            lg: "calc(25% - 24px)",
                                                            xl: "calc(20% - 24px)",
                                                        },
                                                        transition: "all 0.3s ease",
                                                    }}
                                                >
                                                    <MovieCard movie={movie} index={index} />
                                                </Box>
                                            ))}
                                        </Box>

                                        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                                            <MoviePagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
                                        </Box>
                                    </>
                                ) : (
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
                                            No movies found in this category
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                            Try a different category or change the sort order
                                        </Typography>
                                    </Box>
                                )}
                            </>
                        )}
                    </>
                )}
            </Container>
        </AnimatedPage>
    )
}

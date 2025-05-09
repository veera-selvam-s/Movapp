"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Box, InputBase, IconButton, Paper, List, ListItem, Typography, CircularProgress } from "@mui/material"
import { Search, Close, TrendingUp } from "@mui/icons-material"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { styled, alpha } from "@mui/material/styles"
import { useDebounce } from "@/hooks/use-debounce"

interface SearchResult {
    id: number
    title: string
    poster_path: string | null
    release_date: string
    vote_average: number
}

const SearchInputWrapper = styled(motion.div)(({ theme }) => ({
    position: "relative",
    borderRadius: "18px",
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    transition: "all 0.3s ease",
    width: "100%",
    [theme.breakpoints.up("sm")]: {
        width: "auto",
    },
}))

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    width: "100%",
    height: "100%",
    "& .MuiInputBase-input": {
        padding: theme.spacing(1.5, 1, 1.5, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create("width"),
        width: "100%",
        [theme.breakpoints.up("sm")]: {
            width: "12ch",
            "&:focus": {
                width: "20ch",
            },
        },
    },
}))

const SearchIconWrapper = styled("div")(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: alpha(theme.palette.common.white, 0.7),
}))

const SearchResultsWrapper = styled(Paper)(({ theme }) => ({
    position: "absolute",
    right: 0,
    top: "calc(100% + 8px)",
    width: 300,
    maxHeight: 450,
    overflowY: "auto",
    backgroundColor: alpha("#0f1821", 0.95),
    backdropFilter: "blur(10px)",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    zIndex: 1000,
    padding: theme.spacing(1),
    [theme.breakpoints.up("sm")]: {
        width: 350,
    },
    "&::-webkit-scrollbar": {
        width: "8px",
    },
    "&::-webkit-scrollbar-thumb": {
        background: alpha(theme.palette.primary.main, 0.6),
        borderRadius: "4px",
    },
    "&::-webkit-scrollbar-thumb:hover": {
        background: theme.palette.primary.main,
    },
    "&::-webkit-scrollbar-track": {
        background: alpha(theme.palette.common.white, 0.1),
        borderRadius: "4px",
    },
}))

const SearchBar = () => {
    const [searchValue, setSearchValue] = useState("")
    const [focused, setFocused] = useState(false)
    const [results, setResults] = useState<SearchResult[]>([])
    const [loading, setLoading] = useState(false)
    const [showResults, setShowResults] = useState(false)
    const router = useRouter()
    const searchRef = useRef<HTMLDivElement>(null)
    const debouncedSearchTerm = useDebounce(searchValue, 500)

    useEffect(() => {
        // Only search if we have a search term and it's been debounced
        if (debouncedSearchTerm) {
            setLoading(true)
            searchMovies(debouncedSearchTerm)
        } else {
            setResults([])
            setShowResults(false)
        }
    }, [debouncedSearchTerm])

    useEffect(() => {
        // Add click outside listener
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowResults(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    const searchMovies = async (query: string) => {
        try {
            const res = await fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&query=${query}&page=1&include_adult=false`,
            )

            if (!res.ok) {
                throw new Error("Failed to fetch search results")
            }

            const data = await res.json()
            setResults(data.results.slice(0, 5)) // Limit to 5 results for dropdown
            setShowResults(true)
            setLoading(false)
        } catch (error) {
            console.error("Error searching movies:", error)
            setLoading(false)
        }
    }

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
        if (e.target.value.length > 0) {
            setLoading(true)
        } else {
            setLoading(false)
            setResults([])
            setShowResults(false)
        }
    }

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (searchValue.trim()) {
            router.push(`/search?query=${encodeURIComponent(searchValue)}`)
            setSearchValue("")
            setShowResults(false)
        }
    }

    const handleClearSearch = () => {
        setSearchValue("")
        setResults([])
        setShowResults(false)
    }

    const handleViewAllResults = () => {
        if (searchValue.trim()) {
            router.push(`/search?query=${encodeURIComponent(searchValue)}`)
            setShowResults(false)
        }
    }

    return (
        <Box ref={searchRef} sx={{ position: "relative" }}>
            <SearchInputWrapper whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <form onSubmit={handleSearchSubmit}>
                    <SearchIconWrapper>
                        <motion.div
                            animate={{ rotate: loading ? 360 : 0 }}
                            transition={{ duration: 1, repeat: loading ? Number.POSITIVE_INFINITY : 0, ease: "linear" }}
                        >
                            {loading ? <CircularProgress size={20} color="inherit" /> : <Search />}
                        </motion.div>
                    </SearchIconWrapper>
                    <StyledInputBase
                        placeholder="Search movies…"
                        inputProps={{ "aria-label": "search" }}
                        value={searchValue}
                        onChange={handleSearchChange}
                        onFocus={() => {
                            setFocused(true)
                            if (searchValue && results.length > 0) setShowResults(true)
                        }}
                        endAdornment={
                            searchValue && (
                                <IconButton sx={{ color: "white", p: 0.5, mr: 1 }} onClick={handleClearSearch} size="small">
                                    <Close fontSize="small" />
                                </IconButton>
                            )
                        }
                    />
                </form>
            </SearchInputWrapper>

            <AnimatePresence>
                {showResults && (searchValue || focused) && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <SearchResultsWrapper>
                            {loading ? (
                                <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
                                    <CircularProgress size={24} sx={{ color: "#1c7a4c" }} />
                                </Box>
                            ) : results.length > 0 ? (
                                <>
                                    <List disablePadding>
                                        {results.map((result) => (
                                            <Link
                                                key={result.id}
                                                href={`/movie/${result.id}`}
                                                style={{ textDecoration: "none", color: "inherit" }}
                                                onClick={() => setShowResults(false)}
                                            >
                                                <ListItem
                                                    sx={{
                                                        borderRadius: "8px",
                                                        mb: 0.5,
                                                        transition: "background-color 0.2s",
                                                        "&:hover": { bgcolor: "rgba(28, 122, 76, 0.2)" },
                                                    }}
                                                    disablePadding
                                                >
                                                    <Box sx={{ display: "flex", p: 1, width: "100%" }}>
                                                        <Box
                                                            sx={{
                                                                flexShrink: 0,
                                                                width: 50,
                                                                height: 70,
                                                                position: "relative",
                                                                borderRadius: "4px",
                                                                overflow: "hidden",
                                                                mr: 1.5,
                                                            }}
                                                        >
                                                            <Image
                                                                src={
                                                                    result.poster_path
                                                                        ? `https://image.tmdb.org/t/p/w92${result.poster_path}`
                                                                        : "/placeholder.svg"
                                                                }
                                                                alt={result.title}
                                                                fill
                                                                style={{ objectFit: "cover" }}
                                                            />
                                                        </Box>
                                                        <Box sx={{ flex: 1, overflow: "hidden" }}>
                                                            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, color: "white" }} noWrap>
                                                                {result.title}
                                                            </Typography>
                                                            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                                                {result.release_date ? new Date(result.release_date).getFullYear() : "Unknown"}
                                                            </Typography>
                                                            <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
                                                                <Typography
                                                                    variant="caption"
                                                                    sx={{
                                                                        color:
                                                                            result.vote_average > 7
                                                                                ? "#1c7a4c"
                                                                                : result.vote_average > 5
                                                                                    ? "#d97706"
                                                                                    : "#ef4444",
                                                                        fontWeight: 600,
                                                                    }}
                                                                >
                                                                    {result.vote_average.toFixed(1)}
                                                                </Typography>
                                                                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)", ml: 0.5 }}>
                                                                    / 10
                                                                </Typography>
                                                            </Box>
                                                        </Box>
                                                    </Box>
                                                </ListItem>
                                            </Link>
                                        ))}
                                    </List>

                                    <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.1)", pt: 1, px: 1 }}>
                                        <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
                                            <Typography
                                                onClick={handleViewAllResults}
                                                sx={{
                                                    color: "#1c7a4c",
                                                    fontWeight: 500,
                                                    py: 1,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    cursor: "pointer",
                                                    textAlign: "center",
                                                    "&:hover": { textDecoration: "underline" },
                                                }}
                                            >
                                                View all results
                                                <Box component="span" sx={{ display: "inline-flex", alignItems: "center", ml: 0.5 }}>
                                                    <TrendingUp fontSize="small" />
                                                </Box>
                                            </Typography>
                                        </motion.div>
                                    </Box>
                                </>
                            ) : searchValue ? (
                                <Box sx={{ p: 2, textAlign: "center" }}>
                                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                        No results found for "{searchValue}"
                                    </Typography>
                                </Box>
                            ) : null}
                        </SearchResultsWrapper>
                    </motion.div>
                )}
            </AnimatePresence>
        </Box>
    )
}

export default SearchBar

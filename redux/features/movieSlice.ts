import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface Movie {
  id: number
  title: string
  poster_path: string
  backdrop_path: string
  vote_average: number
  overview: string
  release_date: string
}

interface MovieState {
  movies: Movie[]
  favorites: number[]
}

// Initialize state with localStorage favorites if available
const getFavoritesFromStorage = (): number[] => {
  if (typeof window !== "undefined") {
    const storedFavorites = localStorage.getItem("favorites")
    return storedFavorites ? JSON.parse(storedFavorites) : []
  }
  return []
}

const initialState: MovieState = {
  movies: [],
  favorites: typeof window !== "undefined" ? getFavoritesFromStorage() : [],
}

export const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setMovies: (state, action: PayloadAction<Movie[]>) => {
      state.movies = action.payload
    },
    addToFavorites: (state, action: PayloadAction<number>) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload)
      }
    },
    removeFromFavorites: (state, action: PayloadAction<number>) => {
      state.favorites = state.favorites.filter((id) => id !== action.payload)
    },
  },
})

export const { setMovies, addToFavorites, removeFromFavorites } = movieSlice.actions

export default movieSlice.reducer

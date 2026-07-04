import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { favoriteKey, readFavorites } from "@/lib/favorites"
import type { FavoriteItem } from "@/lib/types"

interface Movie {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  vote_average: number
  overview: string
  release_date: string
}

interface MovieState {
  movies: Movie[]
  favorites: FavoriteItem[]
}

// Initialize state with localStorage favorites if available
const getFavoritesFromStorage = (): FavoriteItem[] => readFavorites()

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
    setFavorites: (state, action: PayloadAction<FavoriteItem[]>) => {
      state.favorites = action.payload
    },
    addToFavorites: (state, action: PayloadAction<FavoriteItem>) => {
      if (!state.favorites.some((favorite) => favoriteKey(favorite) === favoriteKey(action.payload))) {
        state.favorites.push(action.payload)
      }
    },
    removeFromFavorites: (state, action: PayloadAction<FavoriteItem>) => {
      state.favorites = state.favorites.filter((favorite) => favoriteKey(favorite) !== favoriteKey(action.payload))
    },
  },
})

export const { setMovies, setFavorites, addToFavorites, removeFromFavorites } = movieSlice.actions

export default movieSlice.reducer

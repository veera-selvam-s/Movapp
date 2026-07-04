export type MediaType = "movie" | "tv"

export interface FavoriteItem {
  id: number
  mediaType: MediaType
}

export interface Movie {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  vote_average: number
  overview: string
  release_date: string
  genre_ids?: number[]
  genres?: { id: number; name: string }[]
  runtime?: number
  tagline?: string
  budget?: number
  revenue?: number
  production_companies?: { id: number; name: string; logo_path: string }[]
  credits?: {
    cast: {
      id: number
      name: string
      character: string
      profile_path: string
    }[]
    crew: {
      id: number
      name: string
      job: string
      department: string
    }[]
  }
  videos?: {
    results: {
      id: string
      key: string
      name: string
      site: string
      type: string
    }[]
  }
  external_ids?: {
    imdb_id?: string
  }
}

export interface TVShow {
  id: number
  name: string
  poster_path: string | null
  backdrop_path: string | null
  vote_average: number
  overview: string
  first_air_date: string
}

export interface PaginatedResponse<T> {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}

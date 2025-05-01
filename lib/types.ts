export interface Movie {
  id: number
  title: string
  poster_path: string
  backdrop_path: string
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
}

export interface TVShow {
  id: number
  name: string
  poster_path: string
  backdrop_path: string
  vote_average: number
  overview: string
  first_air_date: string
}

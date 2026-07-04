import "server-only"

const TMDB_BASE_URL = "https://api.themoviedb.org/3"

export class TmdbError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message)
    this.name = "TmdbError"
  }
}

type TmdbParams = Record<string, string | number | boolean | undefined | null>

interface TmdbFetchOptions {
  params?: TmdbParams
  revalidate?: number
}

const getApiKey = () => {
  const apiKey = process.env.TMDB_API_KEY
  if (!apiKey) {
    throw new TmdbError("TMDB_API_KEY is not configured", 500)
  }
  return apiKey
}

export const buildTmdbUrl = (path: string, params: TmdbParams = {}) => {
  const cleanPath = path.replace(/^\/+/, "")
  const url = new URL(`${TMDB_BASE_URL}/${cleanPath}`)
  url.searchParams.set("api_key", getApiKey())

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value))
    }
  })

  return url
}

export async function tmdbFetch<T>(path: string, options: TmdbFetchOptions = {}): Promise<T> {
  const response = await fetch(buildTmdbUrl(path, options.params), {
    next: { revalidate: options.revalidate ?? 3600 },
  })

  if (!response.ok) {
    throw new TmdbError(`TMDB request failed for ${path}`, response.status)
  }

  return response.json() as Promise<T>
}

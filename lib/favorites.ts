import type { FavoriteItem, MediaType } from "@/lib/types"

const FAVORITES_STORAGE_KEY = "favorites"

export const favoriteKey = ({ id, mediaType }: FavoriteItem) => `${mediaType}:${id}`

const isMediaType = (value: unknown): value is MediaType => value === "movie" || value === "tv"

const normalizeFavorite = (value: unknown): FavoriteItem | null => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return { id: value, mediaType: "movie" }
  }

  if (!value || typeof value !== "object") {
    return null
  }

  const maybeFavorite = value as { id?: unknown; mediaType?: unknown }
  if (typeof maybeFavorite.id !== "number" || !Number.isFinite(maybeFavorite.id) || !isMediaType(maybeFavorite.mediaType)) {
    return null
  }

  return { id: maybeFavorite.id, mediaType: maybeFavorite.mediaType }
}

export const uniqueFavorites = (favorites: FavoriteItem[]) =>
  Array.from(new Map(favorites.map((favorite) => [favoriteKey(favorite), favorite])).values())

export const readFavorites = (): FavoriteItem[] => {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    const normalized = uniqueFavorites(parsed.map(normalizeFavorite).filter(Boolean) as FavoriteItem[])
    const migrated = JSON.stringify(normalized) !== raw
    if (migrated) {
      writeFavorites(normalized)
    }

    return normalized
  } catch {
    return []
  }
}

export const writeFavorites = (favorites: FavoriteItem[]) => {
  if (typeof window === "undefined") {
    return
  }

  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(uniqueFavorites(favorites)))
}

export const hasFavorite = (favorites: FavoriteItem[], favorite: FavoriteItem) =>
  favorites.some((item) => favoriteKey(item) === favoriteKey(favorite))

export const toggleStoredFavorite = (favorite: FavoriteItem) => {
  const favorites = readFavorites()
  const nextFavorites = hasFavorite(favorites, favorite)
    ? favorites.filter((item) => favoriteKey(item) !== favoriteKey(favorite))
    : [...favorites, favorite]

  writeFavorites(nextFavorites)
  return nextFavorites
}

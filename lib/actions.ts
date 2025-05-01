"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

// Example server action to add a movie to favorites (in a real app, this would save to a database)
export async function addToFavorites(movieId: number) {
  // In a real app, you would save to a database here
  console.log(`Adding movie ${movieId} to favorites`)

  // Revalidate the my-list page
  revalidatePath("/my-list")

  // Redirect back to the movie page
  redirect(`/movie/${movieId}`)
}

// Example server action to remove a movie from favorites
export async function removeFromFavorites(movieId: number) {
  // In a real app, you would remove from a database here
  console.log(`Removing movie ${movieId} from favorites`)

  // Revalidate the my-list page
  revalidatePath("/my-list")

  // Redirect back to the my-list page
  redirect("/my-list")
}

// Example server action to search for movies
export async function searchMovies(formData: FormData) {
  const query = formData.get("query")?.toString() || ""

  if (query.trim()) {
    redirect(`/search?query=${encodeURIComponent(query)}`)
  } else {
    redirect("/")
  }
}

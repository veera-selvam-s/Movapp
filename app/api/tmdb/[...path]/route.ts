import { NextResponse, type NextRequest } from "next/server"
import { TmdbError, tmdbFetch } from "@/lib/tmdb"

export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  const searchParams = Object.fromEntries(request.nextUrl.searchParams.entries())

  try {
    const data = await tmdbFetch(path.join("/"), { params: searchParams })
    return NextResponse.json(data)
  } catch (error) {
    if (error instanceof TmdbError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }

    return NextResponse.json({ error: "Unexpected TMDB proxy error" }, { status: 500 })
  }
}

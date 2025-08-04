"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ExternalLinkIcon, TrashIcon, AlertCircle } from "lucide-react"
import { toast } from "sonner"

interface Bookmark {
  id: string
  articleId: string
  title: string
  description: string
  url: string
  publishedAt: string
  author: string
  tags: string[]
  createdAt: string
}

export default function BookmarksList() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchBookmarks()
  }, [])

  const fetchBookmarks = async () => {
    try {
      const response = await fetch("/api/bookmarks")
      if (!response.ok) {
        throw new Error("Failed to fetch bookmarks")
      }
      const data = await response.json()
      setBookmarks(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveBookmark = async (articleId: string) => {
    try {
      const response = await fetch(`/api/bookmarks/${articleId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setBookmarks(bookmarks.filter((bookmark) => bookmark.articleId !== articleId))
        toast.success("Bookmark removed!")
      } else {
        throw new Error("Failed to remove bookmark")
      }
    } catch (error) {
      toast.error("Failed to remove bookmark")
      console.error("Remove bookmark error:", error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-20 bg-gray-200 rounded w-full mb-4"></div>
            <div className="flex justify-between items-center">
              <div className="h-8 bg-gray-200 rounded w-16"></div>
              <div className="h-8 bg-gray-200 rounded w-20"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>Failed to load bookmarks: {error}</AlertDescription>
      </Alert>
    )
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No bookmarks yet</h3>
        <p className="text-gray-600 mb-4">Start bookmarking articles from the home page to build your reading list.</p>
        <Button asChild>
          <a href="/">Browse Articles</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {bookmarks.map((bookmark) => (
        <Card key={bookmark.id} className="h-full flex flex-col hover:shadow-md transition-shadow">
          <CardContent className="p-6 flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{bookmark.title}</h3>
            <p className="text-sm text-gray-600 mb-2">
              by {bookmark.author} • {formatDate(bookmark.publishedAt)}
            </p>
            <p className="text-gray-700 mb-4 line-clamp-3">{bookmark.description}</p>
            <div className="flex flex-wrap gap-1 mb-4">
              {bookmark.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
              {bookmark.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{bookmark.tags.length - 3}
                </Badge>
              )}
            </div>
            <p className="text-xs text-gray-500">Saved on {formatDate(bookmark.createdAt)}</p>
          </CardContent>
          <CardFooter className="p-6 pt-0 flex justify-between items-center">
            <Button variant="outline" size="sm" asChild className="flex items-center space-x-2 bg-transparent">
              <a href={bookmark.url} target="_blank" rel="noopener noreferrer">
                <ExternalLinkIcon className="w-4 h-4" />
                <span>Read</span>
              </a>
            </Button>
            <Button
              onClick={() => handleRemoveBookmark(bookmark.articleId)}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <TrashIcon className="w-4 h-4" />
              <span>Remove</span>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

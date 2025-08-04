"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookmarkIcon, ExternalLinkIcon } from "lucide-react"
import { toast } from "sonner"

interface Article {
  id: number
  title: string
  description: string
  url: string
  published_at: string
  user: {
    name: string
    username: string
  }
  tag_list: string[]
}

interface ArticleCardProps {
  article: Article
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const { data: session } = useSession()
  const [isBookmarking, setIsBookmarking] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  const handleBookmark = async () => {
    if (!session) {
      toast.error("Please sign in to bookmark articles")
      return
    }

    setIsBookmarking(true)
    try {
      const response = await fetch("/api/bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          articleId: article.id,
          title: article.title,
          description: article.description,
          url: article.url,
          publishedAt: article.published_at,
          author: article.user.name,
          tags: article.tag_list,
        }),
      })

      if (response.ok) {
        setIsBookmarked(true)
        toast.success("Article bookmarked!")
      } else if (response.status === 409) {
        toast.info("Article already bookmarked")
        setIsBookmarked(true)
      } else {
        throw new Error("Failed to bookmark article")
      }
    } catch (error) {
      toast.error("Failed to bookmark article")
      console.error("Bookmark error:", error)
    } finally {
      setIsBookmarking(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <Card className="h-full flex flex-col hover:shadow-md transition-shadow">
      <CardContent className="p-6 flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
        <p className="text-sm text-gray-600 mb-2">
          by {article.user.name} • {formatDate(article.published_at)}
        </p>
        <p className="text-gray-700 mb-4 line-clamp-3">{article.description}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {article.tag_list.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              #{tag}
            </Badge>
          ))}
          {article.tag_list.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{article.tag_list.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <Button variant="outline" size="sm" asChild className="flex items-center space-x-2 bg-transparent">
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            <ExternalLinkIcon className="w-4 h-4" />
            <span>Read</span>
          </a>
        </Button>
        {session && (
          <Button
            onClick={handleBookmark}
            disabled={isBookmarking || isBookmarked}
            size="sm"
            variant={isBookmarked ? "default" : "outline"}
            className="flex items-center space-x-2"
          >
            <BookmarkIcon className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
            <span>{isBookmarking ? "Saving..." : isBookmarked ? "Saved" : "Bookmark"}</span>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

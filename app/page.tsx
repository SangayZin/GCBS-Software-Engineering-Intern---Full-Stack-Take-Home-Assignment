import { Suspense } from "react"
import ArticleList from "@/components/article-list"
import Header from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

function ArticleListSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-6">
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2 mb-4" />
            <Skeleton className="h-20 w-full mb-4" />
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-8 w-20" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Quick-Post Content Aggregator</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Discover the latest articles from Dev.to community. Sign in to bookmark your favorite posts and build your
            personal reading list.
          </p>
        </div>

        <Suspense fallback={<ArticleListSkeleton />}>
          <ArticleList />
        </Suspense>
      </main>
    </div>
  )
}

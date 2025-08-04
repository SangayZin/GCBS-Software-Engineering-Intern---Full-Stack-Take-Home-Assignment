"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookmarkIcon, HomeIcon, LogInIcon, LogOutIcon } from "lucide-react"

export default function Header() {
  const { data: session, status } = useSession()

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              Quick-Post
            </Link>
            <nav className="flex items-center space-x-4">
              <Link
                href="/"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <HomeIcon className="w-4 h-4" />
                <span>Home</span>
              </Link>
              {session && (
                <Link
                  href="/bookmarks"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <BookmarkIcon className="w-4 h-4" />
                  <span>Bookmarks</span>
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {status === "loading" ? (
              <div className="w-20 h-9 bg-gray-200 animate-pulse rounded-md" />
            ) : session ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">{session.user?.email}</span>
                <Button onClick={() => signOut()} variant="outline" size="sm" className="flex items-center space-x-2">
                  <LogOutIcon className="w-4 h-4" />
                  <span>Sign Out</span>
                </Button>
              </div>
            ) : (
              <Button onClick={() => signIn()} className="flex items-center space-x-2">
                <LogInIcon className="w-4 h-4" />
                <span>Sign In</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

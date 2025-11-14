import React from 'react'
import { auth } from '@/auth'
import Link from 'next/link'

export default async function page() {
  const session = await auth();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to BUKC Online</h1>
        {session ? (
          <div className="mt-8">
            <p className="text-xl mb-4">Hello, {session.user?.name || "User"}!</p>
            <p className="text-gray-600 mb-6">You are successfully logged in.</p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/main"
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors"
              >
                Go to Main Page
              </Link>
              <Link
                href="/blog"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md transition-colors"
              >
                View Blog
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-xl mb-6">Please sign in to access the application.</p>
            <Link
              href="/signin"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors inline-block"
            >
              Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

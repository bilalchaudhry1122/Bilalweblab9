import { auth } from "@/auth"
import Link from "next/link"
import { SignOut } from "./signout-button"

export async function Navbar() {
  const session = await auth()

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-xl font-bold">
              BUKC Online
            </Link>
            {session && (
              <>
                <Link href="/main" className="hover:text-gray-300">
                  Main
                </Link>
                <Link href="/blog" className="hover:text-gray-300">
                  Blog
                </Link>
              </>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <div className="flex items-center space-x-3">
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  <span className="text-sm">
                    {session.user?.name || "User"}
                  </span>
                </div>
                <SignOut />
              </>
            ) : (
              <Link
                href="/signin"
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}


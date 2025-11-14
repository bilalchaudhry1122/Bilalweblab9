import { signIn } from "@/auth"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function SignIn() {
  const session = await auth()
  
  if (session) {
    redirect("/")
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-3xl font-bold mb-8">Sign In</h1>
      <div className="flex flex-col gap-4">
        <form
          action={async () => {
            "use server"
            await signIn("google")
          }}
        >
          <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md w-full">
            Sign in with Google
          </button>
        </form>
        <form
          action={async () => {
            "use server"
            await signIn("github")
          }}
        >
          <button type="submit" className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-md w-full">
            Sign in with GitHub
          </button>
        </form>
        <form
          action={async () => {
            "use server"
            await signIn("facebook")
          }}
        >
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md w-full">
            Sign in with Facebook
          </button>
        </form>
      </div>
    </div>
  )
} 
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function MainPage() {
  const session = await auth()
  
  if (!session) {
    redirect("/signin")
  }

  // Fetch data from a public API on the server
  let users = []
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      cache: "no-store"
    })
    
    if (!response.ok) {
      throw new Error("Failed to fetch users")
    }
    
    users = await response.json()
  } catch (error) {
    console.error("Error fetching users:", error)
    // Return error message to user
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p className="font-bold">Error loading data</p>
          <p>Failed to fetch users. Please try again later.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Users List</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div key={user.id} className="border rounded-lg p-6 shadow-md">
            <h2 className="text-xl font-semibold mb-2">{user.name}</h2>
            <p className="text-gray-600 mb-1">
              <strong>Email:</strong> {user.email}
            </p>
            <p className="text-gray-600 mb-1">
              <strong>Username:</strong> {user.username}
            </p>
            <p className="text-gray-600">
              <strong>Phone:</strong> {user.phone}
            </p>
            <p className="text-gray-600 mt-2">
              <strong>Website:</strong> {user.website}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}


"use client"

import { useState, useEffect } from "react"

const API_URL = "https://jsonplaceholder.typicode.com/users"

type User = {
  id: number
  name: string
  email: string
  company: { name: string }
}

export default function UserDirectory() {
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState("")
  const [favorites, setFavorites] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  useEffect(() => {
    setLoading(true)
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
  }, [search])

  const filteredUsers = users
    .filter((user) => user.name.includes(search) || user.email.includes(search))
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    )

  const addFavorite = (user: User) => {
    favorites.push(user)
    setFavorites(favorites)
  }

  const removeFavorite = (index: number) => {
    const updated = favorites.filter((_, i) => i !== index)
    setFavorites(updated)
  }

  const isFavorite = (user: User) => {
    return favorites.find((f) => f.id === user.id)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">User Directory</h1>

        <div className="flex gap-4 mb-6">
          <input
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="Search by name or email..."
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-gray-200 rounded-lg"
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          >
            Sort {sortOrder === "asc" ? "↑" : "↓"}
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading users...</p>
        ) : (
          <ul className="space-y-3 mb-10">
            {filteredUsers.map((user, index) => (
              <li
                key={index}
                className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border"
              >
                <div>
                  <p className="font-semibold text-gray-800">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                  <p className="text-xs text-gray-400">{user.company.name}</p>
                </div>
                <button
                  onClick={() => addFavorite(user)}
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    isFavorite(user)
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {isFavorite(user) ? "★ Favorited" : "☆ Favorite"}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Favorites ({favorites.length})
          </h2>
          {favorites.length === 0 ? (
            <p className="text-gray-400">No favorites yet.</p>
          ) : (
            <ul className="space-y-2">
              {favorites.map((user, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between bg-yellow-50 p-3 rounded-lg border border-yellow-200"
                >
                  <span className="font-medium text-gray-800">{user.name}</span>
                  <button
                    onClick={() => removeFavorite(index)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

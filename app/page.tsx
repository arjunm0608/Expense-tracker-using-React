"use client"

import { useState } from "react"
import { ExpenseTracker } from "@/components/expense-tracker"
import { AuthForm } from "@/components/auth/login-form"
import { UserProfile } from "@/components/auth/user-profile"

interface User {
  id: string
  name: string
  email: string
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null)

  const handleLogin = (userData: User) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return <AuthForm onLogin={handleLogin} />
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-rose-50/20 to-blue-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-rose-400 to-blue-500 rounded-2xl flex items-center justify-center mr-3 sm:mr-4 shadow-sm">
                  <svg
                    className="w-6 h-6 sm:w-7 sm:h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-2 text-balance">
                    Expense tracker
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg text-pretty max-w-2xl">
                    Simple expense tracking with smart insights
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                  <div className="w-2 h-2 bg-rose-400 rounded-full mr-2"></div>
                  Smart Categories
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  AI Insights
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mr-2"></div>
                  Analytics
                </span>
              </div>
            </div>

            <div className="flex-shrink-0 w-full sm:w-auto flex justify-center sm:justify-end">
              <UserProfile user={user} onLogout={handleLogout} />
            </div>
          </div>

          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/50 dark:border-gray-700/50 p-4 sm:p-6 lg:p-8">
            <ExpenseTracker />
          </div>
        </div>
      </div>
    </main>
  )
}

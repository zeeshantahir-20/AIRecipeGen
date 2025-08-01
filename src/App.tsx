import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { LoginForm } from './components/auth/login-form'
import { Navbar } from './components/layout/navbar'
import { Sidebar } from './components/layout/sidebar'
import { UserDashboard } from './pages/user/dashboard'
import { GenerateRecipe } from './pages/user/generate-recipe'
import { AdminDashboard } from './pages/admin/admin-dashboard'
import { LoadingSpinner } from './components/ui/loading-spinner'
import { useAuth } from './hooks/useAuth'

function App() {
  const { user, profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center space-y-4">
          <LoadingSpinner size="lg" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user || !profile) {
    return <LoginForm />
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <Navbar />
        <div className="flex h-[calc(100vh-4rem)]">
          <Sidebar />
          <main className="flex-1 overflow-auto p-8">
            <Routes>
              {profile.role === 'admin' ? (
                <>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/*" element={<AdminDashboard />} />
                  <Route path="*" element={<Navigate to="/admin" replace />} />
                </>
              ) : (
                <>
                  <Route path="/dashboard" element={<UserDashboard />} />
                  <Route path="/generate" element={<GenerateRecipe />} />
                  <Route path="/recipes" element={<div>My Recipes (Coming Soon)</div>} />
                  <Route path="/featured" element={<div>Featured Recipes (Coming Soon)</div>} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </>
              )}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
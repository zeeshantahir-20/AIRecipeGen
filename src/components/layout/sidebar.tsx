import { NavLink } from 'react-router-dom'
import { 
  Home, 
  ChefHat, 
  BookOpen, 
  Users, 
  Settings, 
  Star,
  PlusCircle,
  BarChart3
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useAuth } from '../../hooks/useAuth'

const userNavItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: PlusCircle, label: 'Generate Recipe', href: '/generate' },
  { icon: BookOpen, label: 'My Recipes', href: '/recipes' },
  { icon: Star, label: 'Featured Recipes', href: '/featured' },
]

const adminNavItems = [
  { icon: BarChart3, label: 'Overview', href: '/admin' },
  { icon: Users, label: 'Users', href: '/admin/users' },
  { icon: ChefHat, label: 'All Recipes', href: '/admin/recipes' },
  { icon: Star, label: 'Featured', href: '/admin/featured' },
  { icon: Settings, label: 'Content', href: '/admin/content' },
]

export function Sidebar() {
  const { isAdmin } = useAuth()
  const navItems = isAdmin ? adminNavItems : userNavItems

  return (
    <div className="w-64 bg-white/50 backdrop-blur-md border-r border-gray-200 h-full">
      <div className="p-6">
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  'hover:bg-blue-50 hover:text-blue-700 hover:scale-105',
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                    : 'text-gray-700'
                )
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
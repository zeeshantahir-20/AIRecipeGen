import { useState, useEffect } from 'react'
import { TrendingUp, BookOpen, Star, PlusCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { RecipeCard } from '../../components/recipe/recipe-card'
import { AnimatedCard } from '../../components/ui/animated-card'
import { Skeleton } from '../../components/ui/skeleton'
import { supabase, Recipe, HomepageContent } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

export function UserDashboard() {
  const [recentRecipes, setRecentRecipes] = useState<Recipe[]>([])
  const [featuredRecipes, setFeaturedRecipes] = useState<Recipe[]>([])
  const [content, setContent] = useState<HomepageContent[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([
      fetchRecentRecipes(),
      fetchFeaturedRecipes(),
      fetchContent()
    ]).finally(() => setLoading(false))
  }, [user])

  const fetchRecentRecipes = async () => {
    if (!user) return
    
    const { data } = await supabase
      .from('recipes')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(3)
    
    if (data) setRecentRecipes(data)
  }

  const fetchFeaturedRecipes = async () => {
    const { data } = await supabase
      .from('featured_recipes')
      .select(`
        *,
        recipes (*)
      `)
      .order('display_order')
      .limit(3)
    
    if (data) {
      setFeaturedRecipes(data.map(item => item.recipes).filter(Boolean))
    }
  }

  const fetchContent = async () => {
    const { data } = await supabase
      .from('homepage_content')
      .select('*')
      .eq('is_active', true)
      .order('display_order')
    
    if (data) setContent(data)
  }

  const stats = [
    {
      title: 'Total Recipes',
      value: recentRecipes.length,
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'This Month',
      value: recentRecipes.filter(r => 
        new Date(r.created_at).getMonth() === new Date().getMonth()
      ).length,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Favorites',
      value: featuredRecipes.length,
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <Card key={i}>
              <CardContent className="p-6">
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      {content.find(c => c.type === 'banner') && (
        <AnimatedCard className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold mb-2">
              {content.find(c => c.type === 'banner')?.title}
            </h1>
            <p className="text-blue-100 text-lg">
              {content.find(c => c.type === 'banner')?.content}
            </p>
          </CardContent>
        </AnimatedCard>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <AnimatedCard key={stat.title} className="hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </AnimatedCard>
        ))}
      </div>

      {/* Quick Actions */}
      <AnimatedCard>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={() => navigate('/generate')}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Generate New Recipe
            </Button>
            <Button variant="outline" onClick={() => navigate('/recipes')}>
              <BookOpen className="w-4 h-4 mr-2" />
              View All Recipes
            </Button>
            <Button variant="outline" onClick={() => navigate('/featured')}>
              <Star className="w-4 h-4 mr-2" />
              Featured Recipes
            </Button>
          </div>
        </CardContent>
      </AnimatedCard>

      {/* Recent Recipes */}
      {recentRecipes.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Recent Recipes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentRecipes.map(recipe => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe}
                onSelect={(recipe) => navigate(`/recipes/${recipe.id}`)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Featured Recipes */}
      {featuredRecipes.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Featured Recipes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map(recipe => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe}
                showAuthor
                onSelect={(recipe) => navigate(`/featured/${recipe.id}`)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
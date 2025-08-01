import { Clock, Users, Star } from 'lucide-react'
import { Badge } from '../ui/badge'
import { AnimatedCard } from '../ui/animated-card'
import { Recipe } from '../../lib/supabase'
import { formatTime, getDifficultyColor } from '../../lib/utils'

interface RecipeCardProps {
  recipe: Recipe
  showAuthor?: boolean
  onSelect?: (recipe: Recipe) => void
}

export function RecipeCard({ recipe, showAuthor = false, onSelect }: RecipeCardProps) {
  return (
    <AnimatedCard 
      className="cursor-pointer overflow-hidden"
      onClick={() => onSelect?.(recipe)}
    >
      <div className="aspect-video bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
        {recipe.image_url ? (
          <img 
            src={recipe.image_url} 
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <Star className="w-12 h-12 text-orange-400" />
        )}
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-lg leading-tight">{recipe.title}</h3>
          <Badge className={getDifficultyColor(recipe.difficulty)}>
            {recipe.difficulty}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{formatTime(recipe.prep_time + recipe.cook_time)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servings} servings</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-2">
          {recipe.prompt}
        </p>
        
        {showAuthor && (
          <div className="text-xs text-gray-500 pt-2 border-t">
            Created {new Date(recipe.created_at).toLocaleDateString()}
          </div>
        )}
      </div>
    </AnimatedCard>
  )
}
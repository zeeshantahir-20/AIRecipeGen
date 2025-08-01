import { useState } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { RecipeGenerator } from '../../components/recipe/recipe-generator'
import { RecipeCard } from '../../components/recipe/recipe-card'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Recipe } from '../../lib/supabase'
import { useNavigate } from 'react-router-dom'

export function GenerateRecipe() {
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null)
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          AI Recipe Generator
        </h1>
        <p className="text-gray-600 text-lg">
          Describe what you want to cook and let AI create the perfect recipe for you
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <RecipeGenerator onRecipeGenerated={setGeneratedRecipe} />
        </div>

        <div>
          {generatedRecipe ? (
            <div className="space-y-4">
              <Card className="bg-green-50 border-green-200 animate-in slide-in-from-right-6 duration-700">
                <CardContent className="p-4 flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <span className="text-green-800 font-medium">Recipe generated successfully!</span>
                </CardContent>
              </Card>

              <div className="animate-in slide-in-from-right-6 duration-700">
                <RecipeCard 
                  recipe={generatedRecipe}
                  onSelect={() => navigate(`/recipes/${generatedRecipe.id}`)}
                />
              </div>

              <div className="flex space-x-3">
                <Button 
                  onClick={() => navigate(`/recipes/${generatedRecipe.id}`)}
                  className="flex-1"
                >
                  View Recipe
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setGeneratedRecipe(null)}
                >
                  Generate Another
                </Button>
              </div>
            </div>
          ) : (
            <Card className="h-64 flex items-center justify-center border-dashed border-2">
              <div className="text-center text-gray-500">
                <p className="text-lg font-medium">Your generated recipe will appear here</p>
                <p className="text-sm">Fill out the form to get started</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
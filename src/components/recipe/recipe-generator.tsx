import { useState } from 'react'
import { Wand2, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { LoadingSpinner } from '../ui/loading-spinner'
import { Alert, AlertDescription } from '../ui/alert'
import { supabase, Recipe } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'

interface RecipeGeneratorProps {
  onRecipeGenerated?: (recipe: Recipe) => void
}

export function RecipeGenerator({ onRecipeGenerated }: RecipeGeneratorProps) {
  const [prompt, setPrompt] = useState('')
  const [difficulty, setDifficulty] = useState('medium')
  const [servings, setServings] = useState('4')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user } = useAuth()

  const generateRecipe = async () => {
    if (!prompt.trim() || !user) return

    setLoading(true)
    setError('')

    try {
      // Simulate AI recipe generation (replace with actual n8n integration)
      const mockRecipe = {
        title: `Delicious ${prompt.split(' ')[0]} Recipe`,
        ingredients: [
          '2 cups flour',
          '1 cup sugar',
          '2 eggs',
          '1/2 cup butter',
          'Salt to taste'
        ],
        instructions: [
          'Preheat oven to 350°F',
          'Mix dry ingredients in a bowl',
          'Add wet ingredients and mix well',
          'Bake for 25-30 minutes',
          'Let cool and serve'
        ],
        prep_time: 15,
        cook_time: 30,
        servings: parseInt(servings),
        difficulty: difficulty as 'easy' | 'medium' | 'hard',
        image_url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
        prompt: prompt
      }

      // Save to database
      const { data, error } = await supabase
        .from('recipes')
        .insert({
          user_id: user.id,
          ...mockRecipe
        })
        .select()
        .single()

      if (error) throw error

      onRecipeGenerated?.(data)
      setPrompt('')
    } catch (err: any) {
      setError(err.message || 'Failed to generate recipe')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="animate-in slide-in-from-bottom-6 duration-700">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Wand2 className="w-6 h-6 text-purple-600" />
          <span>AI Recipe Generator</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="prompt">What would you like to cook?</Label>
          <Textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., I have chicken and broccoli, make a healthy dinner..."
            className="min-h-[100px] transition-all duration-200 focus:scale-105"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Difficulty Level</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Servings</Label>
            <Select value={servings} onValueChange={setServings}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 person</SelectItem>
                <SelectItem value="2">2 people</SelectItem>
                <SelectItem value="4">4 people</SelectItem>
                <SelectItem value="6">6 people</SelectItem>
                <SelectItem value="8">8 people</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {error && (
          <Alert className="border-red-200 bg-red-50">
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        <Button
          onClick={generateRecipe}
          disabled={!prompt.trim() || loading}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 transition-all duration-200 transform hover:scale-105"
        >
          {loading ? (
            <>
              <LoadingSpinner size="sm" className="mr-2" />
              Generating Recipe...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Recipe
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
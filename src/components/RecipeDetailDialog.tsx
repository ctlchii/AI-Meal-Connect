import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Clock, Flame, ShoppingCart, Play, Tv } from 'lucide-react';
import { Separator } from './ui/separator';

interface Recipe {
  id: string;
  name: string;
  time: string;
  calories: number;
  rating: number;
  difficulty: string;
  image: string;
  ingredients: { name: string; inPantry: boolean }[];
  steps: string[];
  macros: { protein: number; carb: number; fat: number };
}

interface RecipeDetailDialogProps {
  recipe: Recipe;
  open: boolean;
  onClose: () => void;
}

export default function RecipeDetailDialog({ recipe, open, onClose }: RecipeDetailDialogProps) {
  const missingIngredients = recipe.ingredients.filter(i => !i.inPantry);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{recipe.name}</DialogTitle>
          <DialogDescription className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {recipe.time}
            </span>
            <span className="flex items-center gap-1">
              <Flame className="h-4 w-4" />
              {recipe.calories} kcal
            </span>
            <Badge variant="secondary">
              {'★'.repeat(Math.floor(recipe.rating))}
            </Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-sm text-gray-600">Protein</div>
              <div className="text-xl">{recipe.macros.protein}g</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Carb</div>
              <div className="text-xl">{recipe.macros.carb}g</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Fat</div>
              <div className="text-xl">{recipe.macros.fat}g</div>
            </div>
          </div>

          <div>
            <h3 className="mb-3">Nguyên liệu ({recipe.ingredients.length})</h3>
            <div className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={ingredient.inPantry}
                      readOnly
                      className="h-4 w-4"
                    />
                    <span className={ingredient.inPantry ? '' : 'text-orange-600'}>
                      {ingredient.name}
                    </span>
                  </div>
                  {!ingredient.inPantry && (
                    <Badge variant="outline" className="text-orange-600">
                      Thiếu
                    </Badge>
                  )}
                </div>
              ))}
            </div>
            {missingIngredients.length > 0 && (
              <Button className="w-full mt-3" variant="outline">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Thêm {missingIngredients.length} món vào giỏ hàng
              </Button>
            )}
          </div>

          <Separator />

          <div>
            <h3 className="mb-3">Các bước thực hiện ({recipe.steps.length})</h3>
            <div className="space-y-3">
              {recipe.steps.map((step, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-blue-600 text-white flex items-center justify-center">
                    {index + 1}
                  </div>
                  <div className="flex-1 pt-1">
                    <p>{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1 bg-gradient-to-r from-green-500 to-blue-600">
              <Play className="h-4 w-4 mr-2" />
              Bắt Đầu Nấu
            </Button>
            <Button variant="outline">
              <Tv className="h-4 w-4 mr-2" />
              Gửi sang TV
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

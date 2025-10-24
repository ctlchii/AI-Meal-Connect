import { useState } from 'react';
import { Heart, Clock, Users, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface Recipe {
  id: string;
  name: string;
  emoji: string;
  time: string;
  difficulty: string;
  servings: string;
  ingredients: number;
  available: number;
  calories: string;
  steps: number;
}

export default function RecipeSuggestionsScreen() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [savedRecipes, setSavedRecipes] = useState<string[]>([]);

  const filters = [
    { id: 'all', name: 'Tất cả', emoji: '🍽️' },
    { id: 'quick', name: 'Nhanh', emoji: '⚡' },
    { id: 'healthy', name: 'Healthy', emoji: '🥗' },
    { id: 'easy', name: 'Dễ làm', emoji: '👌' },
  ];

  const [recipes] = useState<Recipe[]>([
    {
      id: '1',
      name: 'Salad gà bông cải',
      emoji: '🥗',
      time: '15 phút',
      difficulty: 'Dễ',
      servings: '2 người',
      ingredients: 5,
      available: 4,
      calories: '280 kcal',
      steps: 3,
    },
    {
      id: '2',
      name: 'Gà xào rau củ',
      emoji: '🍗',
      time: '20 phút',
      difficulty: 'Trung bình',
      servings: '3 người',
      ingredients: 6,
      available: 5,
      calories: '420 kcal',
      steps: 5,
    },
    {
      id: '3',
      name: 'Canh cà chua trứng',
      emoji: '🥣',
      time: '15 phút',
      difficulty: 'Dễ',
      servings: '2 người',
      ingredients: 4,
      available: 4,
      calories: '180 kcal',
      steps: 4,
    },
  ]);

  const toggleSave = (id: string) => {
    setSavedRecipes(prev => 
      prev.includes(id) 
        ? prev.filter(recipeId => recipeId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-[#FFF4E0] px-6 pt-12 pb-6">
        <h1 className="text-2xl text-gray-800 mb-2">Món ăn gợi ý</h1>
        <p className="text-gray-600 text-sm">Từ nguyên liệu có sẵn</p>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* AI Insight */}
        <Card className="bg-[#E8F8F0] border-[#A8E6CF] p-4 rounded-xl">
          <div className="flex gap-3">
            <div className="text-2xl flex-shrink-0">💡</div>
            <div className="flex-1">
              <h3 className="text-gray-800 mb-1">Phân tích từ AI</h3>
              <p className="text-sm text-gray-700">
                Bạn có <span className="font-semibold">4 món</span> sắp hết hạn. 
                Các công thức dưới ưu tiên dùng những món này.
              </p>
            </div>
          </div>
        </Card>

        {/* Filters */}
        <div>
          <h2 className="text-sm text-gray-600 mb-3">BẠN MUỐN MÓN GÌ?</h2>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all border ${
                  selectedFilter === filter.id
                    ? 'bg-[#FFF4E0] border-[#FFE8C5] text-gray-800'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl">{filter.emoji}</span>
                <span className="text-sm">{filter.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recipes */}
        <div>
          <h2 className="text-sm text-gray-600 mb-4">CÔNG THỨC PHÙ HỢP ({recipes.length})</h2>
          <div className="space-y-4">
            {recipes.map((recipe) => (
              <Card
                key={recipe.id}
                className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
              >
                {/* Header */}
                <div className="bg-[#FFFBF0] p-4 flex items-center gap-3 relative">
                  <div className="text-5xl">{recipe.emoji}</div>
                  <div className="flex-1">
                    <h3 className="text-lg text-gray-800 mb-1">{recipe.name}</h3>
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {recipe.time}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {recipe.servings}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleSave(recipe.id)}
                    className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm"
                  >
                    <Heart 
                      className={`h-4 w-4 ${
                        savedRecipes.includes(recipe.id) 
                          ? 'fill-red-500 text-red-500' 
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 space-y-4">
                  {/* Info Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-2 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">Độ khó</div>
                      <div className="text-sm text-gray-800">{recipe.difficulty}</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">Calories</div>
                      <div className="text-sm text-gray-800">{recipe.calories}</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">Bước</div>
                      <div className="text-sm text-gray-800">{recipe.steps}</div>
                    </div>
                  </div>

                  {/* Ingredients Progress */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-gray-600">Nguyên liệu có sẵn</span>
                      <span className={recipe.available === recipe.ingredients ? 'text-green-600' : 'text-orange-600'}>
                        {recipe.available}/{recipe.ingredients}
                      </span>
                    </div>
                    <Progress 
                      value={(recipe.available / recipe.ingredients) * 100} 
                      className="h-2"
                    />
                    {recipe.available === recipe.ingredients && (
                      <div className="flex items-center gap-1 mt-2">
                        <TrendingUp className="h-3 w-3 text-green-600" />
                        <span className="text-xs text-green-600">Đủ nguyên liệu để nấu ngay!</span>
                      </div>
                    )}
                    {recipe.available < recipe.ingredients && (
                      <div className="text-xs text-orange-600 mt-2">
                        Thiếu {recipe.ingredients - recipe.available} món cần mua thêm
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      className="text-sm"
                    >
                      Xem chi tiết
                    </Button>
                    <Button
                      className="bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a] text-sm"
                    >
                      Bắt đầu nấu
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Tips */}
        <Card className="bg-[#FFFBF0] border-[#FFD97D] p-4 rounded-xl">
          <div className="flex gap-3">
            <div className="text-2xl flex-shrink-0">✨</div>
            <div>
              <h4 className="text-gray-800 mb-1">Mẹo nấu ăn</h4>
              <p className="text-sm text-gray-700">
                Món ăn có nguyên liệu "sắp hết hạn" được ưu tiên hiển thị để giảm lãng phí thực phẩm
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

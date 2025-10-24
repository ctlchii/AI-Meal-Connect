import { useState } from 'react';
import { Sparkles, Heart, Clock, Users, TrendingUp, Zap, Apple, Activity, Calendar, CheckCircle, ChefHat, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useMealPlan } from './MealPlanContext';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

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
  mood: string;
  goal: string;
}

interface RecipeDetail {
  ingredientsList: { name: string; amount: string; available: boolean }[];
  stepsList: string[];
  macros: { protein: string; carb: string; fat: string };
  tips?: string;
}

export default function MealGeneratorScreen() {
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [savedRecipes, setSavedRecipes] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const { autoScheduleMeal } = useMealPlan();

  const moods = [
    { id: 'quick', name: 'Nhanh gọn', emoji: '⚡', color: 'bg-yellow-50 border-yellow-200' },
    { id: 'comfort', name: 'Thư giãn', emoji: '😌', color: 'bg-blue-50 border-blue-200' },
    { id: 'healthy', name: 'Healthy', emoji: '🥗', color: 'bg-green-50 border-green-200' },
    { id: 'creative', name: 'Sáng tạo', emoji: '🎨', color: 'bg-purple-50 border-purple-200' },
    { id: 'traditional', name: 'Truyền thống', emoji: '🏮', color: 'bg-red-50 border-red-200' },
    { id: 'fancy', name: 'Sang trọng', emoji: '✨', color: 'bg-pink-50 border-pink-200' },
  ];

  const goals = [
    { id: 'lose-weight', name: 'Giảm cân', emoji: '📉', color: 'bg-green-50 border-green-200' },
    { id: 'muscle-gain', name: 'Tăng cơ', emoji: '💪', color: 'bg-blue-50 border-blue-200' },
    { id: 'energy', name: 'Tăng năng lượng', emoji: '⚡', color: 'bg-yellow-50 border-yellow-200' },
    { id: 'immune', name: 'Tăng miễn dịch', emoji: '🛡️', color: 'bg-purple-50 border-purple-200' },
    { id: 'balanced', name: 'Cân bằng', emoji: '⚖️', color: 'bg-orange-50 border-orange-200' },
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
      mood: 'healthy',
      goal: 'lose-weight',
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
      mood: 'quick',
      goal: 'muscle-gain',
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
      mood: 'comfort',
      goal: 'balanced',
    },
  ]);

  // Recipe details database
  const recipeDetails: Record<string, RecipeDetail> = {
    '1': {
      ingredientsList: [
        { name: 'Ức gà', amount: '200g', available: true },
        { name: 'Bông cải xanh', amount: '150g', available: true },
        { name: 'Cà chua bi', amount: '100g', available: true },
        { name: 'Dầu ô liu', amount: '1 muỗng', available: true },
        { name: 'Hạt chia', amount: '1 muỗng', available: false },
      ],
      stepsList: [
        'Luộc ức gà với chút muối, sau đó xé nhỏ',
        'Chần bông cải trong nước sôi 3 phút, vớt ra',
        'Trộn gà, bông cải, cà chua với dầu ô liu, nêm gia vị',
      ],
      macros: { protein: '32g', carb: '18g', fat: '8g' },
      tips: '💡 Thêm hạt chia hoặc hạt óc chó để tăng omega-3!',
    },
    '2': {
      ingredientsList: [
        { name: 'Đùi gà', amount: '300g', available: true },
        { name: 'Cà rốt', amount: '1 củ', available: true },
        { name: 'Ớt chuông', amount: '1 trái', available: true },
        { name: 'Bông cải', amount: '100g', available: true },
        { name: 'Nấm rơm', amount: '50g', available: true },
        { name: 'Sốt teriyaki', amount: '2 muỗng', available: false },
      ],
      stepsList: [
        'Cắt gà thành miếng vừa ăn, ướp với muối tiêu',
        'Cắt rau củ thành miếng vừa',
        'Xào gà cho chín, vớt ra',
        'Xào rau củ cho mềm',
        'Cho gà vào đảo đều, nêm nấm gia vị và sốt',
      ],
      macros: { protein: '38g', carb: '24g', fat: '16g' },
      tips: '💡 Có thể thay gà bằng bò hoặc tôm tùy thích!',
    },
    '3': {
      ingredientsList: [
        { name: 'Cà chua', amount: '2 trái', available: true },
        { name: 'Trứng', amount: '2 quả', available: true },
        { name: 'Hành lá', amount: '1 cây', available: true },
        { name: 'Nước dùng', amount: '500ml', available: true },
      ],
      stepsList: [
        'Cà chua cắt múi cau, đun sôi với nước dùng',
        'Nêm nếm gia vị vừa ăn',
        'Đánh trứng, từ từ rót vào nồi canh đang sôi',
        'Tắt bếp, rắc hành lá lên trên',
      ],
      macros: { protein: '12g', carb: '14g', fat: '8g' },
      tips: '💡 Món ăn nhẹ nhàng, phù hợp cho người đang ốm hoặc muốn giảm cân!',
    },
  };

  const filteredRecipes = recipes.filter(recipe => {
    if (selectedMood && recipe.mood !== selectedMood) return false;
    if (selectedGoal && recipe.goal !== selectedGoal) return false;
    return true;
  });

  const toggleSave = (id: string) => {
    setSavedRecipes(prev => 
      prev.includes(id) 
        ? prev.filter(recipeId => recipeId !== id)
        : [...prev, id]
    );
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
    }, 2000);
  };

  const handleAddToMealPlan = (recipe: Recipe) => {
    const mealItem = {
      name: recipe.name,
      emoji: recipe.emoji,
      time: '', // Will be auto-assigned by AI
      calories: recipe.calories,
      servings: recipe.servings,
      difficulty: recipe.difficulty,
    };

    const result = autoScheduleMeal(mealItem);
    
    if (result.success) {
      toast.success(
        `🎉 Đã thêm vào lịch!`,
        {
          description: `${recipe.emoji} ${recipe.name} - ${result.dayName} (${result.mealType})`,
          duration: 3000,
        }
      );
    } else {
      toast.error(
        'Lịch tuần đã đầy!',
        {
          description: 'Vui lòng xóa bớt món hoặc tạo lịch tuần mới.',
          duration: 3000,
        }
      );
    }
  };

  const handleViewDetail = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setDetailDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#FFF4E0] to-[#FFE8C5] px-6 pt-12 pb-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-6 w-6 text-[#8b6914]" />
          <h1 className="text-2xl text-gray-800">AI Meal Generator</h1>
        </div>
        <p className="text-gray-600 text-sm">
          Tạo món ăn theo tâm trạng & mục tiêu của bạn
        </p>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Tabs for Mood & Goal */}
        <Tabs defaultValue="mood" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-100 p-1 rounded-xl">
            <TabsTrigger value="mood" className="rounded-lg">
              Tâm trạng
            </TabsTrigger>
            <TabsTrigger value="goal" className="rounded-lg">
              Mục tiêu
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mood" className="space-y-4 mt-6">
            <h3 className="text-sm text-gray-600">HÔM NAY BẠN CẢM THẤY THẾ NÀO?</h3>
            <div className="grid grid-cols-2 gap-3">
              {moods.map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.id === selectedMood ? '' : mood.id)}
                  className={`border-2 rounded-xl p-4 transition-all ${
                    selectedMood === mood.id
                      ? mood.color + ' shadow-md'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{mood.emoji}</div>
                  <div className="text-sm text-gray-800">{mood.name}</div>
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="goal" className="space-y-4 mt-6">
            <h3 className="text-sm text-gray-600">MỤC TIÊU DINH DƯỠNG CỦA BẠN?</h3>
            <div className="grid grid-cols-2 gap-3">
              {goals.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => setSelectedGoal(goal.id === selectedGoal ? '' : goal.id)}
                  className={`border-2 rounded-xl p-4 transition-all ${
                    selectedGoal === goal.id
                      ? goal.color + ' shadow-md'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{goal.emoji}</div>
                  <div className="text-sm text-gray-800">{goal.name}</div>
                </button>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={generating}
          className="w-full h-14 bg-gradient-to-r from-[#A8E6CF] to-[#FFD97D] hover:from-[#8fd9b8] hover:to-[#ffd164] text-gray-800"
        >
          {generating ? (
            <>
              <Sparkles className="h-5 w-5 mr-2 animate-spin" />
              AI đang suy nghĩ...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5 mr-2" />
              Tạo món ăn AI
            </>
          )}
        </Button>

        {/* AI Insight */}
        <Card className="bg-[#E8F8F0] border-[#A8E6CF] p-4 rounded-xl">
          <div className="flex gap-3">
            <div className="text-2xl flex-shrink-0">🤖</div>
            <div className="flex-1">
              <h3 className="text-gray-800 mb-1">Phân tích AI</h3>
              <p className="text-sm text-gray-700">
                {selectedMood && selectedGoal ? (
                  <>
                    Dựa trên tâm trạng <span className="font-semibold">{moods.find(m => m.id === selectedMood)?.name}</span> và 
                    mục tiêu <span className="font-semibold">{goals.find(g => g.id === selectedGoal)?.name}</span>, 
                    AI đã tìm thấy {filteredRecipes.length} công thức phù hợp!
                  </>
                ) : selectedMood ? (
                  <>Chọn mục tiêu để AI gợi ý chính xác hơn!</>
                ) : selectedGoal ? (
                  <>Chọn tâm trạng để AI hiểu bạn hơn!</>
                ) : (
                  <>Chọn tâm trạng và mục tiêu để AI tạo món ăn hoàn hảo cho bạn!</>
                )}
              </p>
            </div>
          </div>
        </Card>

        {/* Recipes */}
        {filteredRecipes.length > 0 && (
          <div>
            <h2 className="text-sm text-gray-600 mb-4">
              CÔNG THỨC PHÙ HỢP ({filteredRecipes.length})
            </h2>
            <div className="space-y-4">
              {filteredRecipes.map((recipe) => (
                <Card
                  key={recipe.id}
                  className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-[#FFFBF0] to-[#FFF4E0] p-4 flex items-center gap-3 relative">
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
                        onClick={() => handleViewDetail(recipe)}
                      >
                        Xem chi tiết
                      </Button>
                      <Button
                        onClick={() => handleAddToMealPlan(recipe)}
                        className="bg-gradient-to-r from-[#FFD97D] to-[#FFE8C5] hover:from-[#ffd164] hover:to-[#ffd9a5] text-[#7a5c1e] text-sm"
                      >
                        <Calendar className="h-4 w-4 mr-1.5" />
                        Thêm vào lịch
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {filteredRecipes.length === 0 && (selectedMood || selectedGoal) && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🍳</div>
            <p className="text-gray-500 mb-2">Chưa có công thức phù hợp</p>
            <p className="text-sm text-gray-400">Thử chọn lựa chọn khác nhé!</p>
          </div>
        )}
      </div>

      {/* Recipe Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-xl">
              <span className="text-4xl">{selectedRecipe?.emoji}</span>
              <span>{selectedRecipe?.name}</span>
            </DialogTitle>
          </DialogHeader>
          
          {selectedRecipe && recipeDetails[selectedRecipe.id] && (
            <div className="space-y-4">
              {/* Quick Info */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#FFF4E0] rounded-xl p-3 text-center">
                  <div className="text-xs text-gray-600 mb-1">Thời gian</div>
                  <div className="text-sm text-gray-800">{selectedRecipe.time}</div>
                </div>
                <div className="bg-[#E8F8F0] rounded-xl p-3 text-center">
                  <div className="text-xs text-gray-600 mb-1">Khẩu phần</div>
                  <div className="text-sm text-gray-800">{selectedRecipe.servings}</div>
                </div>
                <div className="bg-purple-50 rounded-xl p-3 text-center">
                  <div className="text-xs text-gray-600 mb-1">Độ khó</div>
                  <div className="text-sm text-gray-800">{selectedRecipe.difficulty}</div>
                </div>
              </div>

              {/* Macros */}
              <div className="bg-gradient-to-r from-[#E8F8F0] to-[#FFF4E0] rounded-xl p-4">
                <h4 className="text-gray-800 mb-3 flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  <span>Dinh dưỡng ({selectedRecipe.calories})</span>
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Protein</div>
                    <div className="text-lg text-gray-800">{recipeDetails[selectedRecipe.id].macros.protein}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Carb</div>
                    <div className="text-lg text-gray-800">{recipeDetails[selectedRecipe.id].macros.carb}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Fat</div>
                    <div className="text-lg text-gray-800">{recipeDetails[selectedRecipe.id].macros.fat}</div>
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div>
                <h4 className="text-gray-800 mb-3 flex items-center gap-2">
                  <ChefHat className="h-4 w-4" />
                  <span>Nguyên liệu ({recipeDetails[selectedRecipe.id].ingredientsList.length})</span>
                </h4>
                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  {recipeDetails[selectedRecipe.id].ingredientsList.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : 'bg-orange-500'}`} />
                        <span className={item.available ? 'text-gray-700' : 'text-orange-600'}>
                          {item.name}
                        </span>
                      </div>
                      <span className="text-gray-600">{item.amount}</span>
                    </div>
                  ))}
                </div>
                
                {/* Missing items warning */}
                {recipeDetails[selectedRecipe.id].ingredientsList.some(i => !i.available) && (
                  <div className="mt-2 flex items-start gap-2 bg-orange-50 border border-orange-200 rounded-xl p-3">
                    <ShoppingCart className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-orange-700">
                        Thiếu {recipeDetails[selectedRecipe.id].ingredientsList.filter(i => !i.available).length} nguyên liệu
                      </p>
                      <Button 
                        variant="link" 
                        className="text-xs text-orange-600 p-0 h-auto"
                        onClick={() => {
                          toast.success('Đã thêm vào giỏ hàng!');
                        }}
                      >
                        Thêm vào giỏ hàng →
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Steps */}
              <div>
                <h4 className="text-gray-800 mb-3 flex items-center gap-2">
                  <span>📝</span>
                  <span>Cách làm ({recipeDetails[selectedRecipe.id].stepsList.length} bước)</span>
                </h4>
                <div className="space-y-3">
                  {recipeDetails[selectedRecipe.id].stepsList.map((step, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0 w-7 h-7 bg-gradient-to-br from-[#FFD97D] to-[#FFE8C5] rounded-full flex items-center justify-center text-sm text-[#7a5c1e]">
                        {index + 1}
                      </div>
                      <p className="text-sm text-gray-700 flex-1 pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              {recipeDetails[selectedRecipe.id].tips && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-sm text-gray-700">
                    {recipeDetails[selectedRecipe.id].tips}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setDetailDialogOpen(false)}
                  className="rounded-xl"
                >
                  Đóng
                </Button>
                <Button
                  onClick={() => {
                    handleAddToMealPlan(selectedRecipe);
                    setDetailDialogOpen(false);
                  }}
                  className="bg-gradient-to-r from-[#FFD97D] to-[#FFE8C5] hover:from-[#ffd164] hover:to-[#ffd9a5] text-[#7a5c1e] rounded-xl"
                >
                  <Calendar className="h-4 w-4 mr-1.5" />
                  Thêm vào lịch
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState } from 'react';
import { Calendar, Plus, ChefHat, Clock, Users, Trash2, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useMealPlan } from './MealPlanContext';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';

export default function MealPlanScreen() {
  const { weekPlan, updateMeal } = useMealPlan();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | null>(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // Form state for manual add
  const [mealName, setMealName] = useState('');
  const [mealEmoji, setMealEmoji] = useState('🍚');
  const [mealCalories, setMealCalories] = useState('');
  const [mealTime, setMealTime] = useState('');

  // Common food emojis
  const foodEmojis = ['🍚', '🍜', '🍲', '🥗', '🍕', '🍔', '🌮', '🍱', '🍛', '🥘', '🍝', '🥙', '🍳', '🥞', '🧇', '🥐', '🥖', '🥪', '🌭', '🍿'];

  // AI meal database
  const aiMealDatabase = {
    breakfast: [
      { name: 'Phở bò', emoji: '🍜', calories: '350', time: '7:00' },
      { name: 'Bánh mì thịt', emoji: '🥖', calories: '380', time: '7:30' },
      { name: 'Cháo gà', emoji: '🍲', calories: '280', time: '7:00' },
      { name: 'Xôi gà', emoji: '🍚', calories: '420', time: '7:00' },
      { name: 'Bún bò', emoji: '🍜', calories: '400', time: '7:30' },
      { name: 'Trứng ốp la + cơm', emoji: '🍳', calories: '320', time: '7:00' },
    ],
    lunch: [
      { name: 'Cơm sườn', emoji: '🍱', calories: '650', time: '12:00' },
      { name: 'Cơm gà xối mỡ', emoji: '🍛', calories: '680', time: '12:30' },
      { name: 'Bún chả', emoji: '🍜', calories: '550', time: '12:00' },
      { name: 'Mì xào hải sản', emoji: '🍝', calories: '600', time: '12:30' },
      { name: 'Cơm rang dương châu', emoji: '🍚', calories: '580', time: '12:00' },
      { name: 'Phở bò', emoji: '🍜', calories: '500', time: '12:30' },
    ],
    dinner: [
      { name: 'Lẩu hải sản', emoji: '🍲', calories: '520', time: '19:00' },
      { name: 'Cơm chiên cá mặn', emoji: '🍚', calories: '480', time: '19:30' },
      { name: 'Pizza gia đình', emoji: '🍕', calories: '650', time: '19:00' },
      { name: 'Cơm tấm sườn', emoji: '🍱', calories: '620', time: '19:30' },
      { name: 'Bún riêu', emoji: '🍜', calories: '450', time: '19:00' },
      { name: 'Mì Ý sốt bò bằm', emoji: '🍝', calories: '580', time: '19:30' },
    ],
  };

  const handleRemoveMeal = (dayId: string, mealType: 'breakfast' | 'lunch' | 'dinner') => {
    updateMeal(dayId, mealType, null);
    toast.success('Đã xóa món khỏi lịch');
  };

  const handleOpenAddDialog = (dayId: string, mealType: 'breakfast' | 'lunch' | 'dinner') => {
    setSelectedDay(dayId);
    setSelectedMealType(mealType);
    
    // Set default time based on meal type
    const defaultTimes = {
      breakfast: '7:00',
      lunch: '12:00',
      dinner: '19:00',
    };
    setMealTime(defaultTimes[mealType]);
    
    // Reset form
    setMealName('');
    setMealEmoji('🍚');
    setMealCalories('');
    
    setIsAddDialogOpen(true);
  };

  const handleAddMeal = () => {
    if (!mealName || !mealCalories || !selectedDay || !selectedMealType) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    updateMeal(selectedDay, selectedMealType, {
      name: mealName,
      emoji: mealEmoji,
      calories: `${mealCalories} kcal`,
      time: mealTime,
    });

    toast.success(`Đã thêm ${mealName} vào lịch!`);
    setIsAddDialogOpen(false);
  };

  const handleAiAutoGenerate = () => {
    setIsAiGenerating(true);
    
    // Simulate AI thinking
    setTimeout(() => {
      let addedCount = 0;
      
      weekPlan.forEach((day) => {
        // Generate breakfast if empty
        if (!day.breakfast) {
          const randomMeal = aiMealDatabase.breakfast[Math.floor(Math.random() * aiMealDatabase.breakfast.length)];
          updateMeal(day.id, 'breakfast', {
            name: randomMeal.name,
            emoji: randomMeal.emoji,
            calories: `${randomMeal.calories} kcal`,
            time: randomMeal.time,
          });
          addedCount++;
        }
        
        // Generate lunch if empty
        if (!day.lunch) {
          const randomMeal = aiMealDatabase.lunch[Math.floor(Math.random() * aiMealDatabase.lunch.length)];
          updateMeal(day.id, 'lunch', {
            name: randomMeal.name,
            emoji: randomMeal.emoji,
            calories: `${randomMeal.calories} kcal`,
            time: randomMeal.time,
          });
          addedCount++;
        }
        
        // Generate dinner if empty
        if (!day.dinner) {
          const randomMeal = aiMealDatabase.dinner[Math.floor(Math.random() * aiMealDatabase.dinner.length)];
          updateMeal(day.id, 'dinner', {
            name: randomMeal.name,
            emoji: randomMeal.emoji,
            calories: `${randomMeal.calories} kcal`,
            time: randomMeal.time,
          });
          addedCount++;
        }
      });
      
      setIsAiGenerating(false);
      toast.success(`🤖 AI đã thêm ${addedCount} món vào lịch!`);
    }, 1500);
  };

  const totalCalories = weekPlan.reduce((total, day) => {
    let dayTotal = 0;
    if (day.breakfast) dayTotal += parseInt(day.breakfast.calories);
    if (day.lunch) dayTotal += parseInt(day.lunch.calories);
    if (day.dinner) dayTotal += parseInt(day.dinner.calories);
    return total + dayTotal;
  }, 0);

  const plannedMeals = weekPlan.reduce((total, day) => {
    let count = 0;
    if (day.breakfast) count++;
    if (day.lunch) count++;
    if (day.dinner) count++;
    return total + count;
  }, 0);

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#FFFBF0] to-[#FFF4E0] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-6 w-6 text-[#8b6914]" />
              <h1 className="text-2xl text-gray-800">Meal Plan</h1>
            </div>
            <p className="text-gray-600 text-sm">
              Lịch bữa ăn tuần này
            </p>
          </div>
          <Button size="sm" className="bg-[#FFD97D] hover:bg-[#ffd164] text-[#7a5c1e]">
            <Plus className="h-4 w-4 mr-1" />
            Thêm
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="text-gray-600 text-xs mb-1">Đã lên kế hoạch</div>
            <div className="text-2xl text-gray-800">{plannedMeals}/21</div>
            <div className="text-xs text-gray-500">bữa ăn tuần này</div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="text-gray-600 text-xs mb-1">Tổng calories</div>
            <div className="text-2xl text-gray-800">{(totalCalories / 1000).toFixed(1)}k</div>
            <div className="text-xs text-gray-500">kcal dự kiến</div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {/* Weekly Plan */}
        {weekPlan.map((day) => (
          <Card key={day.id} className="border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            {/* Day Header */}
            <div className="bg-[#FFFBF0] p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-800">{day.dayName}</h3>
                  <p className="text-sm text-gray-600">{day.date}/2025</p>
                </div>
                <Badge className={`${
                  day.breakfast && day.lunch && day.dinner
                    ? 'bg-green-500'
                    : 'bg-gray-400'
                } text-white`}>
                  {[day.breakfast, day.lunch, day.dinner].filter(Boolean).length}/3
                </Badge>
              </div>
            </div>

            {/* Meals */}
            <div className="p-4 space-y-3">
              {/* Breakfast */}
              <div className="flex items-center gap-3">
                <div className="w-16 text-center">
                  <div className="text-xs text-gray-600">Sáng</div>
                  {day.breakfast && (
                    <div className="text-xs text-gray-500">{day.breakfast.time}</div>
                  )}
                </div>
                {day.breakfast ? (
                  <div className="flex-1 flex items-center gap-3 bg-[#E8F8F0] p-3 rounded-lg group relative">
                    <div className="text-2xl">{day.breakfast.emoji}</div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-800">{day.breakfast.name}</div>
                      <div className="text-xs text-gray-600">{day.breakfast.calories}</div>
                    </div>
                    <button
                      onClick={() => handleRemoveMeal(day.id, 'breakfast')}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-red-100 rounded-lg"
                      title="Xóa"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleOpenAddDialog(day.id, 'breakfast')}
                    className="flex-1 border-2 border-dashed border-gray-300 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-sm text-gray-400">+ Thêm món</div>
                  </button>
                )}
              </div>

              {/* Lunch */}
              <div className="flex items-center gap-3">
                <div className="w-16 text-center">
                  <div className="text-xs text-gray-600">Trưa</div>
                  {day.lunch && (
                    <div className="text-xs text-gray-500">{day.lunch.time}</div>
                  )}
                </div>
                {day.lunch ? (
                  <div className="flex-1 flex items-center gap-3 bg-[#FFF4E0] p-3 rounded-lg group relative">
                    <div className="text-2xl">{day.lunch.emoji}</div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-800">{day.lunch.name}</div>
                      <div className="text-xs text-gray-600">{day.lunch.calories}</div>
                    </div>
                    <button
                      onClick={() => handleRemoveMeal(day.id, 'lunch')}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-red-100 rounded-lg"
                      title="Xóa"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleOpenAddDialog(day.id, 'lunch')}
                    className="flex-1 border-2 border-dashed border-gray-300 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-sm text-gray-400">+ Thêm món</div>
                  </button>
                )}
              </div>

              {/* Dinner */}
              <div className="flex items-center gap-3">
                <div className="w-16 text-center">
                  <div className="text-xs text-gray-600">Tối</div>
                  {day.dinner && (
                    <div className="text-xs text-gray-500">{day.dinner.time}</div>
                  )}
                </div>
                {day.dinner ? (
                  <div className="flex-1 flex items-center gap-3 bg-purple-50 p-3 rounded-lg group relative">
                    <div className="text-2xl">{day.dinner.emoji}</div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-800">{day.dinner.name}</div>
                      <div className="text-xs text-gray-600">{day.dinner.calories}</div>
                    </div>
                    <button
                      onClick={() => handleRemoveMeal(day.id, 'dinner')}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-red-100 rounded-lg"
                      title="Xóa"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleOpenAddDialog(day.id, 'dinner')}
                    className="flex-1 border-2 border-dashed border-gray-300 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-sm text-gray-400">+ Thêm món</div>
                  </button>
                )}
              </div>
            </div>
          </Card>
        ))}

        {/* AI Auto Plan */}
        <Card className="bg-gradient-to-r from-[#E8F8F0] to-[#FFF4E0] border-none p-4 rounded-xl shadow-sm">
          <div className="flex gap-3">
            <ChefHat className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-gray-800 mb-2">Để AI lên kế hoạch?</h3>
              <p className="text-sm text-gray-700 mb-3">
                AI sẽ tự động sắp xếp bữa ăn cân bằng dựa trên thực phẩm có sẵn và sở thích gia đình
              </p>
              <Button 
                size="sm" 
                onClick={handleAiAutoGenerate}
                disabled={isAiGenerating}
                className="bg-white hover:bg-gray-50 text-gray-800 disabled:opacity-50"
              >
                {isAiGenerating ? (
                  <>
                    <Sparkles className="h-4 w-4 mr-1 animate-spin" />
                    Đang tạo...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-1" />
                    Tạo lịch tự động
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Add Meal Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <span className="text-2xl">✍️</span>
              <span>Thêm món ăn</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Meal Type Badge */}
            <div className="flex items-center justify-center">
              <Badge className={`${
                selectedMealType === 'breakfast' ? 'bg-[#E8F8F0] text-green-700' :
                selectedMealType === 'lunch' ? 'bg-[#FFF4E0] text-[#8b6914]' :
                'bg-purple-100 text-purple-700'
              } border-0`}>
                {selectedMealType === 'breakfast' && '🌅 Bữa sáng'}
                {selectedMealType === 'lunch' && '☀️ Bữa trưa'}
                {selectedMealType === 'dinner' && '🌙 Bữa tối'}
              </Badge>
            </div>

            {/* Emoji Selector */}
            <div>
              <Label className="text-gray-700 mb-2 block">Emoji món ăn</Label>
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl max-h-32 overflow-y-auto">
                {foodEmojis.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setMealEmoji(emoji)}
                    className={`text-2xl p-2 rounded-lg transition-all ${
                      mealEmoji === emoji 
                        ? 'bg-[#FFD97D] scale-110' 
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Meal Name */}
            <div>
              <Label htmlFor="mealName" className="text-gray-700 mb-2 block">
                Tên món ăn
              </Label>
              <Input
                id="mealName"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
                placeholder="VD: Cơm sườn"
                className="rounded-xl"
              />
            </div>

            {/* Calories */}
            <div>
              <Label htmlFor="mealCalories" className="text-gray-700 mb-2 block">
                Calories (kcal)
              </Label>
              <Input
                id="mealCalories"
                type="number"
                value={mealCalories}
                onChange={(e) => setMealCalories(e.target.value)}
                placeholder="VD: 450"
                className="rounded-xl"
              />
            </div>

            {/* Time */}
            <div>
              <Label htmlFor="mealTime" className="text-gray-700 mb-2 block">
                Thời gian ăn
              </Label>
              <Input
                id="mealTime"
                type="time"
                value={mealTime}
                onChange={(e) => setMealTime(e.target.value)}
                className="rounded-xl"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
                className="flex-1 rounded-xl"
              >
                Hủy
              </Button>
              <Button
                onClick={handleAddMeal}
                className="flex-1 bg-[#FFD97D] hover:bg-[#ffd164] text-[#7a5c1e] rounded-xl"
              >
                ✅ Thêm vào lịch
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

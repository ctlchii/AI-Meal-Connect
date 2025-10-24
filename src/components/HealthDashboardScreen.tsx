import { useState } from 'react';
import { Activity, TrendingUp, TrendingDown, Target } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export default function HealthDashboardScreen() {
  const [dailyStats] = useState({
    calories: { consumed: 1450, target: 2000 },
    protein: { consumed: 68, target: 80 },
    carbs: { consumed: 180, target: 250 },
    fat: { consumed: 45, target: 65 },
    water: { consumed: 6, target: 8 },
  });

  const [weeklyTrend] = useState({
    avgCalories: 1820,
    change: -5.2,
    status: 'good',
  });

  const [nutrients] = useState([
    { name: 'Vitamin C', value: 85, unit: 'mg', target: 90, status: 'good' },
    { name: 'Calcium', value: 720, unit: 'mg', target: 1000, status: 'low' },
    { name: 'Iron', value: 14, unit: 'mg', target: 18, status: 'low' },
    { name: 'Fiber', value: 28, unit: 'g', target: 25, status: 'good' },
  ]);

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 px-6 pt-12 pb-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-6 w-6 text-purple-600" />
          <h1 className="text-2xl text-gray-800">Health Dashboard</h1>
        </div>
        <p className="text-gray-600 text-sm mb-6">
          Theo dõi dinh dưỡng hàng ngày
        </p>

        {/* Today's Summary */}
        <Card className="bg-white p-4 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800">Hôm nay</h3>
            <Badge className={`${
              weeklyTrend.status === 'good' ? 'bg-green-500' : 'bg-yellow-500'
            } text-white`}>
              {weeklyTrend.change > 0 ? '+' : ''}{weeklyTrend.change}%
            </Badge>
          </div>
          <div className="text-3xl text-gray-800 mb-1">
            {dailyStats.calories.consumed}/{dailyStats.calories.target}
          </div>
          <div className="text-sm text-gray-600 mb-3">kcal</div>
          <Progress 
            value={(dailyStats.calories.consumed / dailyStats.calories.target) * 100} 
            className="h-2"
          />
        </Card>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Macros */}
        <div>
          <h2 className="text-sm text-gray-600 mb-4">CHẤT DINH DƯỠNG CHÍNH</h2>
          <div className="grid grid-cols-2 gap-3">
            {/* Protein */}
            <Card className="border border-gray-200 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-700">🥩 Protein</span>
                <span className={`text-xs ${getProgressColor((dailyStats.protein.consumed / dailyStats.protein.target) * 100)}`}>
                  {Math.round((dailyStats.protein.consumed / dailyStats.protein.target) * 100)}%
                </span>
              </div>
              <div className="text-xl text-gray-800 mb-1">
                {dailyStats.protein.consumed}g
              </div>
              <Progress 
                value={(dailyStats.protein.consumed / dailyStats.protein.target) * 100} 
                className="h-2 mb-1"
              />
              <div className="text-xs text-gray-500">Mục tiêu: {dailyStats.protein.target}g</div>
            </Card>

            {/* Carbs */}
            <Card className="border border-gray-200 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-700">🍚 Carbs</span>
                <span className={`text-xs ${getProgressColor((dailyStats.carbs.consumed / dailyStats.carbs.target) * 100)}`}>
                  {Math.round((dailyStats.carbs.consumed / dailyStats.carbs.target) * 100)}%
                </span>
              </div>
              <div className="text-xl text-gray-800 mb-1">
                {dailyStats.carbs.consumed}g
              </div>
              <Progress 
                value={(dailyStats.carbs.consumed / dailyStats.carbs.target) * 100} 
                className="h-2 mb-1"
              />
              <div className="text-xs text-gray-500">Mục tiêu: {dailyStats.carbs.target}g</div>
            </Card>

            {/* Fat */}
            <Card className="border border-gray-200 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-700">🥑 Chất béo</span>
                <span className={`text-xs ${getProgressColor((dailyStats.fat.consumed / dailyStats.fat.target) * 100)}`}>
                  {Math.round((dailyStats.fat.consumed / dailyStats.fat.target) * 100)}%
                </span>
              </div>
              <div className="text-xl text-gray-800 mb-1">
                {dailyStats.fat.consumed}g
              </div>
              <Progress 
                value={(dailyStats.fat.consumed / dailyStats.fat.target) * 100} 
                className="h-2 mb-1"
              />
              <div className="text-xs text-gray-500">Mục tiêu: {dailyStats.fat.target}g</div>
            </Card>

            {/* Water */}
            <Card className="border border-gray-200 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-700">💧 Nước</span>
                <span className={`text-xs ${getProgressColor((dailyStats.water.consumed / dailyStats.water.target) * 100)}`}>
                  {Math.round((dailyStats.water.consumed / dailyStats.water.target) * 100)}%
                </span>
              </div>
              <div className="text-xl text-gray-800 mb-1">
                {dailyStats.water.consumed} ly
              </div>
              <Progress 
                value={(dailyStats.water.consumed / dailyStats.water.target) * 100} 
                className="h-2 mb-1"
              />
              <div className="text-xs text-gray-500">Mục tiêu: {dailyStats.water.target} ly</div>
            </Card>
          </div>
        </div>

        {/* Vitamins & Minerals */}
        <div>
          <h2 className="text-sm text-gray-600 mb-4">VITAMIN & KHOÁNG CHẤT</h2>
          <div className="space-y-3">
            {nutrients.map((nutrient, index) => (
              <Card key={index} className="border border-gray-200 p-4 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-800">{nutrient.name}</span>
                  <Badge className={`text-xs ${
                    nutrient.status === 'good' ? 'bg-green-500' : 'bg-yellow-500'
                  } text-white`}>
                    {nutrient.status === 'good' ? '✓ Đủ' : '⚠ Thiếu'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700">
                    {nutrient.value} {nutrient.unit}
                  </span>
                  <span className="text-sm text-gray-600">
                    / {nutrient.target} {nutrient.unit}
                  </span>
                </div>
                <Progress 
                  value={(nutrient.value / nutrient.target) * 100} 
                  className="h-2"
                />
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Trend */}
        <Card className="bg-[#E8F8F0] border-[#A8E6CF] p-4 rounded-xl">
          <div className="flex gap-3">
            {weeklyTrend.change < 0 ? (
              <TrendingDown className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            ) : (
              <TrendingUp className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <h3 className="text-gray-800 mb-1">Xu hướng tuần này</h3>
              <p className="text-sm text-gray-700">
                Trung bình {weeklyTrend.avgCalories} kcal/ngày. 
                {weeklyTrend.change < 0 ? ' Giảm ' : ' Tăng '}
                <span className="font-semibold">{Math.abs(weeklyTrend.change)}%</span> so với tuần trước.
              </p>
            </div>
          </div>
        </Card>

        {/* Goal */}
        <Card className="bg-[#FFFBF0] border-[#FFD97D] p-4 rounded-xl">
          <div className="flex gap-3">
            <Target className="h-5 w-5 text-[#8b6914] flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-gray-800 mb-1">Mục tiêu dinh dưỡng</h3>
              <p className="text-sm text-gray-700">
                Cần tăng thêm <span className="font-semibold">Calcium</span> và <span className="font-semibold">Iron</span>. 
                AI gợi ý thêm sữa, phô mai và rau xanh vào bữa ăn.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

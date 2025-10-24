import { useState } from 'react';
import { Camera, Plus, Bell, AlertCircle, Sparkles, TrendingUp, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface FoodItem {
  id: string;
  name: string;
  category: string;
  emoji: string;
  quantity: string;
  expiry: string;
  daysLeft: number;
  status: 'fresh' | 'warning' | 'critical';
}

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [items] = useState<FoodItem[]>([
    { id: '1', name: 'Cà chua', category: 'Rau củ', emoji: '🍅', quantity: '500g', expiry: '28/10', daysLeft: 3, status: 'warning' },
    { id: '2', name: 'Ức gà', category: 'Thịt cá', emoji: '🍗', quantity: '300g', expiry: '30/10', daysLeft: 5, status: 'fresh' },
    { id: '3', name: 'Sữa tươi', category: 'Sữa', emoji: '🥛', quantity: '1 lít', expiry: '26/10', daysLeft: 1, status: 'critical' },
    { id: '4', name: 'Bông cải', category: 'Rau củ', emoji: '🥦', quantity: '1 bó', expiry: '29/10', daysLeft: 4, status: 'fresh' },
    { id: '5', name: 'Trứng', category: 'Sữa', emoji: '🥚', quantity: '10 quả', expiry: '05/11', daysLeft: 10, status: 'fresh' },
  ]);

  const [gamificationStats] = useState({
    savedItems: 23,
    co2Saved: 12.5,
    moneySaved: 450000,
  });

  const criticalItems = items.filter(item => item.status === 'critical');
  const warningItems = items.filter(item => item.status === 'warning');

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-[#E8F8F0] border-[#A8E6CF]';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#E8F8F0] to-[#D4F1E3] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-gray-800 mb-1">AI Meal Connect</h1>
            <p className="text-gray-600 text-sm">Hôm nay: 25/10/2025</p>
          </div>
          <button className="relative p-3 bg-white rounded-full shadow-sm">
            <Bell className="h-5 w-5 text-gray-700" />
            {(criticalItems.length + warningItems.length) > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {criticalItems.length + warningItems.length}
              </span>
            )}
          </button>
        </div>

        {/* Gamification Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl mb-1">🎯</div>
            <div className="text-xl text-gray-800">{gamificationStats.savedItems}</div>
            <div className="text-xs text-gray-600">Món tiết kiệm</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl mb-1">🌱</div>
            <div className="text-xl text-gray-800">{gamificationStats.co2Saved}kg</div>
            <div className="text-xs text-gray-600">CO₂ giảm</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl mb-1">💰</div>
            <div className="text-xl text-gray-800">{(gamificationStats.moneySaved / 1000).toFixed(0)}k</div>
            <div className="text-xs text-gray-600">Tiết kiệm</div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-5">
        {/* Critical Alert */}
        {criticalItems.length > 0 && (
          <Card className="bg-red-50 border-red-200 p-4 rounded-xl shadow-sm">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-gray-800 mb-1">⚠️ Cần dùng ngay!</h3>
                <p className="text-sm text-gray-700 mb-3">
                  {criticalItems.length} món sắp hết hạn trong 1-2 ngày
                </p>
                <div className="space-y-2">
                  {criticalItems.map(item => (
                    <div key={item.id} className="flex items-center gap-2 text-sm">
                      <span>{item.emoji}</span>
                      <span className="text-gray-700">{item.name}</span>
                      <span className="text-red-600">· Còn {item.daysLeft} ngày</span>
                    </div>
                  ))}
                </div>
                <Button 
                  size="sm" 
                  onClick={() => onNavigate('save-food')}
                  className="mt-3 bg-red-600 hover:bg-red-700 text-white"
                >
                  Xem cách tiết kiệm ngay
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Quick Actions */}
        <div>
          <h2 className="text-sm text-gray-600 mb-3">THAO TÁC NHANH</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={() => onNavigate('pantry')}
              className="h-20 bg-[#E8F8F0] hover:bg-[#d4eee0] text-gray-800 rounded-xl shadow-sm border border-[#A8E6CF] flex flex-col items-center justify-center gap-2"
            >
              <Camera className="h-5 w-5" />
              <span className="text-sm">Quét hóa đơn</span>
            </Button>
            <Button 
              onClick={() => onNavigate('meal-generator')}
              className="h-20 bg-[#FFF4E0] hover:bg-[#ffe8c5] text-gray-800 rounded-xl shadow-sm border border-[#FFE8C5] flex flex-col items-center justify-center gap-2"
            >
              <Sparkles className="h-5 w-5" />
              <span className="text-sm">AI gợi ý món</span>
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card 
            onClick={() => onNavigate('meal-plan')}
            className="bg-gradient-to-br from-[#FFFBF0] to-[#FFF4E0] border-[#FFD97D] p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-all"
          >
            <div className="text-3xl mb-2">📅</div>
            <h3 className="text-gray-800 mb-1">Lịch bữa ăn</h3>
            <p className="text-xs text-gray-600">Lên kế hoạch tuần</p>
          </Card>

          <Card 
            onClick={() => onNavigate('shopping')}
            className="bg-gradient-to-br from-[#FFF4E0] to-[#FFE8C5] border-[#FFD97D] p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-all"
          >
            <div className="text-3xl mb-2">🛒</div>
            <h3 className="text-gray-800 mb-1">Giỏ hàng</h3>
            <p className="text-xs text-gray-600">Mua sắm thông minh</p>
          </Card>

          <Card 
            onClick={() => onNavigate('family')}
            className="bg-gradient-to-br from-[#E8F8F0] to-[#D4F1E3] border-[#A8E6CF] p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-all"
          >
            <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
            <h3 className="text-gray-800 mb-1">Gia đình</h3>
            <p className="text-xs text-gray-600">Khẩu vị từng người</p>
          </Card>

          <Card 
            onClick={() => onNavigate('health')}
            className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-all"
          >
            <div className="text-3xl mb-2">💪</div>
            <h3 className="text-gray-800 mb-1">Sức khỏe</h3>
            <p className="text-xs text-gray-600">Theo dõi dinh dưỡng</p>
          </Card>
        </div>

        {/* AI Suggestion */}
        <Card className="bg-[#FFFBF0] border-[#FFD97D] p-4 rounded-xl shadow-sm">
          <div className="flex gap-3">
            <div className="text-2xl flex-shrink-0">💡</div>
            <div className="flex-1">
              <h3 className="text-gray-800 mb-2">Gợi ý từ AI</h3>
              <p className="text-sm text-gray-700 mb-3">
                Bạn có đủ nguyên liệu để làm:<br />
                <span className="font-semibold text-[#8b6914]">🥗 Salad gà bông cải</span>
              </p>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={() => onNavigate('meal-generator')}
                  className="bg-[#FFD97D] hover:bg-[#ffd164] text-[#7a5c1e]"
                >
                  Xem công thức
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-[#FFD97D]"
                >
                  Đổi món khác
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Achievement Badge */}
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 p-4 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
              <Award className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-800 mb-1">🏆 Huy hiệu mới!</h3>
              <p className="text-sm text-gray-600">
                "Chiến binh không lãng phí" - Đã tiết kiệm 20+ món ăn
              </p>
            </div>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
        </Card>

        {/* Recent Items */}
        <div>
          <h2 className="text-sm text-gray-600 mb-3">TRONG TỦ LẠNH ({items.length})</h2>
          <div className="space-y-3">
            {items.slice(0, 3).map((item) => (
              <Card
                key={item.id}
                className={`border ${getStatusBg(item.status)} p-4 rounded-xl shadow-sm`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{item.emoji}</div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 mb-1">{item.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span>{item.quantity}</span>
                      <span>•</span>
                      <span>HSD: {item.expiry}</span>
                    </div>
                  </div>
                  <Badge className={`text-xs ${
                    item.status === 'critical' ? 'bg-red-500' :
                    item.status === 'warning' ? 'bg-orange-500' :
                    'bg-green-500'
                  } text-white`}>
                    {item.daysLeft} ngày
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
          <Button 
            variant="outline" 
            onClick={() => onNavigate('pantry')}
            className="w-full mt-3"
          >
            Xem tất cả ({items.length})
          </Button>
        </div>
      </div>
    </div>
  );
}

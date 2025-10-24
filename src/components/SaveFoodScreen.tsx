import { useState } from 'react';
import { AlertTriangle, Clock, Sparkles, ChefHat, Gift, TrendingDown, X, MapPin, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface CriticalItem {
  id: string;
  name: string;
  emoji: string;
  quantity: string;
  daysLeft: number;
  solutions: number;
}

interface Solution {
  id: string;
  type: 'recipe' | 'preserve' | 'donate';
  title: string;
  description: string;
  time: string;
  difficulty: string;
  itemsUsed: number;
}

interface RecipeDetail {
  ingredients: { name: string; amount: string }[];
  steps: string[];
  tips?: string;
}

interface PreserveDetail {
  method: string;
  temperature: string;
  duration: string;
  steps: string[];
  tips?: string;
}

interface DonationLocation {
  name: string;
  address: string;
  phone: string;
  hours: string;
  acceptedItems: string[];
}

export default function SaveFoodScreen() {
  const [openDialog, setOpenDialog] = useState<string | null>(null);
  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null);

  const [criticalItems] = useState<CriticalItem[]>([
    { id: '1', name: 'Sữa tươi', emoji: '🥛', quantity: '1 lít', daysLeft: 1, solutions: 3 },
    { id: '2', name: 'Cà chua', emoji: '🍅', quantity: '500g', daysLeft: 3, solutions: 5 },
    { id: '3', name: 'Cá hồi', emoji: '🐟', quantity: '250g', daysLeft: 2, solutions: 4 },
  ]);

  const [solutions] = useState<Solution[]>([
    {
      id: '1',
      type: 'recipe',
      title: 'Làm sữa chua tại nhà',
      description: 'Biến sữa tươi thành sữa chua, bảo quản được 7 ngày',
      time: '8 giờ',
      difficulty: 'Dễ',
      itemsUsed: 1,
    },
    {
      id: '2',
      type: 'recipe',
      title: 'Nước sốt cà chua',
      description: 'Làm nước sốt, đóng lọ, dùng được 2 tuần',
      time: '30 phút',
      difficulty: 'Dễ',
      itemsUsed: 1,
    },
    {
      id: '3',
      type: 'preserve',
      title: 'Đông lạnh cá hồi',
      description: 'Ướp gia vị và đông lạnh, giữ được 1 tháng',
      time: '10 phút',
      difficulty: 'Rất dễ',
      itemsUsed: 1,
    },
    {
      id: '4',
      type: 'donate',
      title: 'Quyên góp thực phẩm',
      description: 'Chia sẻ với hàng xóm hoặc tổ chức từ thiện',
      time: '5 phút',
      difficulty: 'Rất dễ',
      itemsUsed: 3,
    },
  ]);

  const [stats] = useState({
    savedThisMonth: 12,
    wasteReduced: 85,
    moneySaved: 320000,
  });

  // Recipe details database
  const recipeDetails: Record<string, RecipeDetail> = {
    '1': {
      ingredients: [
        { name: 'Sữa tươi', amount: '1 lít' },
        { name: 'Sữa chua có sẵn', amount: '2 muỗng canh' },
        { name: 'Đường (tùy chọn)', amount: '2 muỗng canh' },
      ],
      steps: [
        'Đun sữa tươi đến 85°C rồi để nguội đến 42-45°C',
        'Trộn đều sữa chua có sẵn với sữa tươi đã nguội',
        'Đổ hỗn hợp vào hộp sạch, đậy kín',
        'Ủ trong túi giữ nhiệt hoặc nồi cơm điện 6-8 tiếng',
        'Cho vào tủ lạnh và sử dụng trong 7 ngày',
      ],
      tips: '💡 Mẹo: Dùng nhiệt kế để kiểm tra nhiệt độ chính xác, sữa chua sẽ đặc và thơm hơn!',
    },
    '2': {
      ingredients: [
        { name: 'Cà chua', amount: '500g' },
        { name: 'Tỏi băm', amount: '2 tép' },
        { name: 'Hành tây', amount: '1/2 củ' },
        { name: 'Dầu ô liu', amount: '2 muỗng canh' },
        { name: 'Muối, tiêu, đường', amount: 'Vừa đủ' },
        { name: 'Lá húng quế', amount: 'Vài lá' },
      ],
      steps: [
        'Chần cà chua, lột vỏ và cắt nhỏ',
        'Phi thơm tỏi, hành tây với dầu ô liu',
        'Cho cà chua vào xào đều, nêm gia vị',
        'Đun nhỏ lửa 20-25 phút cho đến khi sánh',
        'Cho lá húng quế vào, tắt bếp',
        'Để nguội, cho vào lọ thủy tinh đã khử trùng',
      ],
      tips: '💡 Bảo quản trong tủ lạnh, dùng được 2 tuần. Có thể dùng cho mì ý, pizza hoặc nhiều món khác!',
    },
  };

  // Preservation details database
  const preserveDetails: Record<string, PreserveDetail> = {
    '3': {
      method: 'Đông lạnh có ướp gia vị',
      temperature: '-18°C đến -20°C',
      duration: 'Lên đến 1 tháng',
      steps: [
        'Rửa sạch cá hồi, thấm khô bằng khăn giấy',
        'Ướp cá với muối, tiêu, tỏi băm và chanh',
        'Để cá ướp trong 15-20 phút',
        'Chia cá thành từng phần ăn vừa đủ',
        'Bọc kín từng phần bằng màng bọc thực phẩm',
        'Cho vào túi zip, xả hết không khí, ghi nhãn ngày tháng',
        'Đặt ở ngăn đông lạnh',
      ],
      tips: '💡 Khi cần dùng, rã đông trong tủ lạnh qua đêm. Không nên rã đông ở nhiệt độ phòng!',
    },
  };

  // Donation locations database
  const donationLocations: DonationLocation[] = [
    {
      name: 'Quỹ Bảo trợ Trẻ em Việt Nam',
      address: '106 Trần Hưng Đạo, Q.1, TP.HCM',
      phone: '028 3829 8803',
      hours: 'T2-T6: 8:00 - 17:00',
      acceptedItems: ['Gạo', 'Mì gói', 'Đồ khô', 'Sữa hộp'],
    },
    {
      name: 'Trung tâm Từ thiện Chùa Vĩnh Nghiêm',
      address: '339 Nam Kỳ Khởi Nghĩa, Q.3, TP.HCM',
      phone: '028 3848 3153',
      hours: 'Mỗi ngày: 6:00 - 18:00',
      acceptedItems: ['Thực phẩm khô', 'Đồ hộp', 'Rau củ tươi'],
    },
    {
      name: 'Mái ấm Thiên Ân',
      address: '123 Lê Văn Việt, Q.9, TP.HCM',
      phone: '028 3897 2234',
      hours: 'T2-CN: 7:00 - 19:00',
      acceptedItems: ['Tất cả thực phẩm còn hạn sử dụng'],
    },
    {
      name: 'Chia sẻ với hàng xóm',
      address: 'Cộng đồng gần bạn',
      phone: 'Liên hệ trực tiếp',
      hours: 'Linh hoạt',
      acceptedItems: ['Thực phẩm tươi sống', 'Đồ ăn dư thừa'],
    },
  ];

  const handleOpenDialog = (solution: Solution) => {
    setSelectedSolution(solution);
    setOpenDialog(solution.type);
  };

  const getSolutionColor = (type: string) => {
    switch (type) {
      case 'recipe':
        return 'bg-[#FFF4E0] border-[#FFD97D]';
      case 'preserve':
        return 'bg-[#E8F8F0] border-[#A8E6CF]';
      case 'donate':
        return 'bg-purple-50 border-purple-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getSolutionIcon = (type: string) => {
    switch (type) {
      case 'recipe':
        return <ChefHat className="h-5 w-5 text-[#8b6914]" />;
      case 'preserve':
        return <Clock className="h-5 w-5 text-green-600" />;
      case 'donate':
        return <Gift className="h-5 w-5 text-purple-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 px-6 pt-12 pb-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="h-6 w-6 text-red-600" />
          <h1 className="text-2xl text-gray-800">Tiết kiệm AI</h1>
        </div>
        <p className="text-gray-600 text-sm mb-6">
          Tiết kiệm đồ ăn sắp hỏng với AI
        </p>

        {/* Monthly Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl mb-1">✅</div>
            <div className="text-xl text-gray-800">{stats.savedThisMonth}</div>
            <div className="text-xs text-gray-600">Đã tiết kiệm</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl mb-1">📉</div>
            <div className="text-xl text-gray-800">{stats.wasteReduced}%</div>
            <div className="text-xs text-gray-600">Giảm lãng phí</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl mb-1">💰</div>
            <div className="text-xl text-gray-800">{(stats.moneySaved / 1000).toFixed(0)}k</div>
            <div className="text-xs text-gray-600">Tiết kiệm</div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Critical Items */}
        <div>
          <h2 className="text-sm text-gray-600 mb-4">
            ⚠️ CẦN TIẾT KIỆM NGAY ({criticalItems.length} MÓN)
          </h2>
          <div className="space-y-3">
            {criticalItems.map((item) => (
              <Card
                key={item.id}
                className="bg-red-50 border-red-200 p-4 rounded-xl shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{item.emoji}</div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 mb-1">{item.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <span>{item.quantity}</span>
                      <span>•</span>
                      <span className="text-red-600">Còn {item.daysLeft} ngày</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <Sparkles className="h-3 w-3" />
                      <span>{item.solutions} cách tiết kiệm</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="relative w-16 h-16">
                      <svg className="w-16 h-16 -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                          className="text-red-200"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                          strokeDasharray={`${((7 - item.daysLeft) / 7) * 175.93} 175.93`}
                          className="text-red-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs text-red-600">{item.daysLeft}d</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Recommendation */}
        <Card className="bg-[#FFFBF0] border-[#FFD97D] p-4 rounded-xl shadow-sm">
          <div className="flex gap-3">
            <div className="text-2xl flex-shrink-0">🤖</div>
            <div className="flex-1">
              <h3 className="text-gray-800 mb-2">Đề xuất từ AI</h3>
              <p className="text-sm text-gray-700 mb-3">
                Nếu tiết kiệm được <span className="font-semibold">{criticalItems.length} món</span> này, 
                bạn sẽ tiết kiệm <span className="font-semibold">~65.000đ</span> và giảm 
                <span className="font-semibold"> 2.3kg CO₂</span>!
              </p>
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-green-600" />
                <span className="text-xs text-green-600">Giảm lãng phí 95% so với tuần trước</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Solutions */}
        <div>
          <h2 className="text-sm text-gray-600 mb-4">
            💡 GIẢI PHÁP TIẾT KIỆM ĐỒ ĂN
          </h2>
          <div className="space-y-3">
            {solutions.map((solution) => (
              <Card
                key={solution.id}
                className={`border ${getSolutionColor(solution.type)} p-4 rounded-xl shadow-sm`}
              >
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    {getSolutionIcon(solution.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-gray-800">{solution.title}</h3>
                      <Badge className="text-xs bg-white/70 text-gray-700">
                        {solution.itemsUsed} món
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">
                      {solution.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                      <span>⏱️ {solution.time}</span>
                      <span>•</span>
                      <span>📊 {solution.difficulty}</span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleOpenDialog(solution)}
                      className={`w-full ${
                        solution.type === 'recipe' ? 'bg-[#FFD97D] hover:bg-[#ffd164] text-[#7a5c1e]' :
                        solution.type === 'preserve' ? 'bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a]' :
                        'bg-purple-500 hover:bg-purple-600 text-white'
                      }`}
                    >
                      {solution.type === 'recipe' && 'Xem công thức'}
                      {solution.type === 'preserve' && 'Hướng dẫn bảo quản'}
                      {solution.type === 'donate' && 'Tìm nơi quyên góp'}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Tips */}
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200 p-4 rounded-xl shadow-sm">
          <div className="flex gap-3">
            <div className="text-2xl flex-shrink-0">🌱</div>
            <div>
              <h4 className="text-gray-800 mb-1">Mẹo giảm lãng phí</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Kiểm tra tủ lạnh trước khi đi chợ</li>
                <li>• Sắp xếp thức ăn theo hạn sử dụng</li>
                <li>• Chia nhỏ và đông lạnh nếu không dùng ngay</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>

      {/* Recipe Dialog */}
      <Dialog open={openDialog === 'recipe'} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <span className="text-2xl">👨‍🍳</span>
              <span>{selectedSolution?.title}</span>
            </DialogTitle>
          </DialogHeader>
          
          {selectedSolution && recipeDetails[selectedSolution.id] && (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
              {/* Info */}
              <div className="bg-[#FFF4E0] rounded-xl p-4">
                <div className="flex gap-4 text-sm text-gray-700">
                  <span>⏱️ {selectedSolution.time}</span>
                  <span>📊 {selectedSolution.difficulty}</span>
                </div>
              </div>

              {/* Ingredients */}
              <div>
                <h4 className="text-gray-800 mb-3 flex items-center gap-2">
                  <span>🥘</span>
                  <span>Nguyên liệu</span>
                </h4>
                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  {recipeDetails[selectedSolution.id].ingredients.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-gray-700">{item.name}</span>
                      <span className="text-gray-600">{item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div>
                <h4 className="text-gray-800 mb-3 flex items-center gap-2">
                  <span>📝</span>
                  <span>Các bước thực hiện</span>
                </h4>
                <div className="space-y-3">
                  {recipeDetails[selectedSolution.id].steps.map((step, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-[#FFD97D] rounded-full flex items-center justify-center text-sm text-[#7a5c1e]">
                        {index + 1}
                      </div>
                      <p className="text-sm text-gray-700 flex-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              {recipeDetails[selectedSolution.id].tips && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-sm text-gray-700">
                    {recipeDetails[selectedSolution.id].tips}
                  </p>
                </div>
              )}

              {/* Action Button */}
              <Button 
                className="w-full bg-[#FFD97D] hover:bg-[#ffd164] text-[#7a5c1e]"
                onClick={() => setOpenDialog(null)}
              >
                ✅ Đã hiểu
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Preserve Dialog */}
      <Dialog open={openDialog === 'preserve'} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <span className="text-2xl">🧊</span>
              <span>{selectedSolution?.title}</span>
            </DialogTitle>
          </DialogHeader>
          
          {selectedSolution && preserveDetails[selectedSolution.id] && (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
              {/* Info Cards */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#E8F8F0] rounded-xl p-3 text-center">
                  <div className="text-xl mb-1">❄️</div>
                  <div className="text-xs text-gray-600">Nhiệt độ</div>
                  <div className="text-sm text-gray-800 mt-1">
                    {preserveDetails[selectedSolution.id].temperature}
                  </div>
                </div>
                <div className="bg-[#E8F8F0] rounded-xl p-3 text-center">
                  <div className="text-xl mb-1">⏰</div>
                  <div className="text-xs text-gray-600">Thời hạn</div>
                  <div className="text-sm text-gray-800 mt-1">
                    {preserveDetails[selectedSolution.id].duration}
                  </div>
                </div>
                <div className="bg-[#E8F8F0] rounded-xl p-3 text-center">
                  <div className="text-xl mb-1">📦</div>
                  <div className="text-xs text-gray-600">Phương pháp</div>
                  <div className="text-xs text-gray-800 mt-1">
                    Đông lạnh
                  </div>
                </div>
              </div>

              {/* Steps */}
              <div>
                <h4 className="text-gray-800 mb-3 flex items-center gap-2">
                  <span>📝</span>
                  <span>Các bước thực hiện</span>
                </h4>
                <div className="space-y-3">
                  {preserveDetails[selectedSolution.id].steps.map((step, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-[#A8E6CF] rounded-full flex items-center justify-center text-sm text-[#1a5c3a]">
                        {index + 1}
                      </div>
                      <p className="text-sm text-gray-700 flex-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              {preserveDetails[selectedSolution.id].tips && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-gray-700">
                    {preserveDetails[selectedSolution.id].tips}
                  </p>
                </div>
              )}

              {/* Action Button */}
              <Button 
                className="w-full bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a]"
                onClick={() => setOpenDialog(null)}
              >
                ✅ Đã hiểu
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Donate Dialog */}
      <Dialog open={openDialog === 'donate'} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <span className="text-2xl">🎁</span>
              <span>Nơi quyên góp thực phẩm</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {/* Description */}
            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-gray-700">
                💜 Chia sẻ thực phẩm còn tốt với người cần giúp đỡ. Cùng nhau giảm lãng phí!
              </p>
            </div>

            {/* Locations */}
            <div className="space-y-3">
              {donationLocations.map((location, index) => (
                <Card key={index} className="border-purple-200 bg-white p-4 rounded-xl">
                  <div className="space-y-2">
                    <h4 className="text-gray-800 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-purple-600" />
                      {location.name}
                    </h4>
                    <div className="text-sm text-gray-600 space-y-1 pl-6">
                      <p className="flex items-start gap-2">
                        <span className="flex-shrink-0">📍</span>
                        <span>{location.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        {location.phone}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        {location.hours}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-gray-100">
                      <p className="text-xs text-gray-600 mb-2">Nhận:</p>
                      <div className="flex flex-wrap gap-1">
                        {location.acceptedItems.map((item, i) => (
                          <Badge 
                            key={i} 
                            className="text-xs bg-purple-100 text-purple-700 border-0"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Action Button */}
            <Button 
              className="w-full bg-purple-500 hover:bg-purple-600 text-white"
              onClick={() => setOpenDialog(null)}
            >
              ✅ Đã hiểu
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

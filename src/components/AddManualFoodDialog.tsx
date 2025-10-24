import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { CalendarIcon, Sparkles, Loader2, Wand2 } from 'lucide-react';
import { Badge } from './ui/badge';

interface AddManualFoodDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (item: FoodItemInput) => void;
}

export interface FoodItemInput {
  name: string;
  category: string;
  emoji: string;
  quantity: string;
  expiry: string;
  location: string;
}

const categories = [
  { value: 'Rau củ', emoji: '🥬' },
  { value: 'Thịt cá', emoji: '🍖' },
  { value: 'Sữa', emoji: '🥛' },
  { value: 'Trái cây', emoji: '🍎' },
  { value: 'Gia dụng', emoji: '🧴' },
  { value: 'Khác', emoji: '📦' },
];

const locations = [
  'Ngăn rau',
  'Ngăn đá',
  'Cửa tủ',
  'Khay trứng',
  'Tủ bếp',
  'Ngăn chính',
];

const emojiByCategory: Record<string, string[]> = {
  'Rau củ': ['🥬', '🥕', '🍅', '🥦', '🌽', '🥒', '🧅', '🧄', '🥔', '🫑'],
  'Thịt cá': ['🍗', '🥩', '🐟', '🦐', '🍖', '🥓', '🦆', '🐓'],
  'Sữa': ['🥛', '🧀', '🥚', '🧈', '🍶'],
  'Trái cây': ['🍎', '🍊', '🍌', '🍇', '🍓', '🥝', '🍑', '🍉', '🥭'],
  'Gia dụng': ['🧴', '🧽', '🧼', '🧻'],
  'Khác': ['📦', '🥫', '🍯', '🫙'],
};

// AI Shelf Life Database - Số ngày bảo quản
interface ShelfLifeData {
  days: number;
  condition: string;
}

const shelfLifeDatabase: Record<string, ShelfLifeData> = {
  // Rau củ
  'cà chua': { days: 5, condition: 'Ngăn rau, nhiệt độ 10-15°C' },
  'cà rốt': { days: 14, condition: 'Ngăn rau, bọc túi' },
  'bông cải': { days: 7, condition: 'Ngăn rau' },
  'bông cải xanh': { days: 7, condition: 'Ngăn rau' },
  'rau muống': { days: 3, condition: 'Ngăn rau, rửa sạch' },
  'xà lách': { days: 5, condition: 'Ngăn rau' },
  'dưa chuột': { days: 7, condition: 'Ngăn rau' },
  'hành tây': { days: 30, condition: 'Tủ bếp, khô ráo' },
  'tỏi': { days: 90, condition: 'Tủ bếp, khô ráo' },
  'khoai tây': { days: 21, condition: 'Tủ bếp, tránh ánh sáng' },
  'ớt': { days: 10, condition: 'Ngăn rau' },
  
  // Thịt cá
  'thịt gà': { days: 2, condition: 'Ngăn đá, đông lạnh' },
  'ức gà': { days: 2, condition: 'Ngăn đá, đông lạnh' },
  'thịt heo': { days: 3, condition: 'Ngăn đá, đông lạnh' },
  'thịt bò': { days: 3, condition: 'Ngăn đá, đông lạnh' },
  'cá hồi': { days: 2, condition: 'Ngăn đá, đông lạnh' },
  'cá': { days: 2, condition: 'Ngăn đá, đông lạnh' },
  'tôm': { days: 2, condition: 'Ngăn đá, đông lạnh' },
  'mực': { days: 2, condition: 'Ngăn đá' },
  'thịt': { days: 3, condition: 'Ngăn đá, đông lạnh' },
  
  // Sữa & trứng
  'sữa tươi': { days: 7, condition: 'Cửa tủ, đậy kín' },
  'sữa': { days: 7, condition: 'Cửa tủ' },
  'trứng gà': { days: 21, condition: 'Khay trứng' },
  'trứng': { days: 21, condition: 'Khay trứng' },
  'bơ': { days: 14, condition: 'Cửa tủ' },
  'phô mai': { days: 14, condition: 'Ngăn chính, bọc kín' },
  'sữa chua': { days: 10, condition: 'Ngăn chính' },
  
  // Trái cây
  'táo': { days: 14, condition: 'Ngăn rau' },
  'chuối': { days: 5, condition: 'Nhiệt độ phòng tốt hơn' },
  'cam': { days: 14, condition: 'Ngăn rau' },
  'nho': { days: 7, condition: 'Ngăn rau, rửa trước khi ăn' },
  'dâu tây': { days: 5, condition: 'Ngăn rau' },
  'dưa hấu': { days: 7, condition: 'Ngăn chính sau khi cắt' },
  'xoài': { days: 5, condition: 'Ngăn rau khi chín' },
  'ổi': { days: 7, condition: 'Ngăn rau' },
  
  // Gia dụng
  'nước rửa chén': { days: 365, condition: 'Tủ bếp' },
  'nước giặt': { days: 365, condition: 'Tủ bếp' },
  'xà phòng': { days: 365, condition: 'Tủ bếp' },
};

// Default shelf life by category
const defaultShelfLife: Record<string, number> = {
  'Rau củ': 7,
  'Thịt cá': 3,
  'Sữa': 7,
  'Trái cây': 7,
  'Gia dụng': 365,
  'Khác': 30,
};

// AI Category Detection Database
interface CategoryDetectionData {
  category: string;
  emoji: string;
  confidence: number;
}

const categoryDetectionDatabase: Record<string, CategoryDetectionData> = {
  // Rau củ
  'cà chua': { category: 'Rau củ', emoji: '🍅', confidence: 98 },
  'cà rốt': { category: 'Rau củ', emoji: '🥕', confidence: 98 },
  'bông cải': { category: 'Rau củ', emoji: '🥦', confidence: 98 },
  'bông cải xanh': { category: 'Rau củ', emoji: '🥦', confidence: 98 },
  'súp lơ': { category: 'Rau củ', emoji: '🥦', confidence: 98 },
  'rau muống': { category: 'Rau củ', emoji: '🥬', confidence: 95 },
  'rau': { category: 'Rau củ', emoji: '🥬', confidence: 80 },
  'xà lách': { category: 'Rau củ', emoji: '🥬', confidence: 95 },
  'dưa chuột': { category: 'Rau củ', emoji: '🥒', confidence: 98 },
  'dưa leo': { category: 'Rau củ', emoji: '🥒', confidence: 95 },
  'hành': { category: 'Rau củ', emoji: '🧅', confidence: 95 },
  'tỏi': { category: 'Rau củ', emoji: '🧄', confidence: 98 },
  'khoai tây': { category: 'Rau củ', emoji: '🥔', confidence: 98 },
  'khoai': { category: 'Rau củ', emoji: '🥔', confidence: 85 },
  'ớt': { category: 'Rau củ', emoji: '🫑', confidence: 95 },
  'tiêu': { category: 'Rau củ', emoji: '🫑', confidence: 90 },
  'bắp': { category: 'Rau củ', emoji: '🌽', confidence: 90 },
  'ngô': { category: 'Rau củ', emoji: '🌽', confidence: 95 },
  
  // Thịt cá
  'thịt gà': { category: 'Thịt cá', emoji: '🍗', confidence: 98 },
  'gà': { category: 'Thịt cá', emoji: '🍗', confidence: 90 },
  'ức gà': { category: 'Thịt cá', emoji: '🍗', confidence: 98 },
  'đùi gà': { category: 'Thịt cá', emoji: '🍗', confidence: 98 },
  'thịt heo': { category: 'Thịt cá', emoji: '🥩', confidence: 98 },
  'thịt lợn': { category: 'Thịt cá', emoji: '🥩', confidence: 98 },
  'heo': { category: 'Thịt cá', emoji: '🥩', confidence: 90 },
  'lợn': { category: 'Thịt cá', emoji: '🥩', confidence: 90 },
  'thịt bò': { category: 'Thịt cá', emoji: '🥩', confidence: 98 },
  'bò': { category: 'Thịt cá', emoji: '🥩', confidence: 90 },
  'thịt': { category: 'Thịt cá', emoji: '🍖', confidence: 85 },
  'cá': { category: 'Thịt cá', emoji: '🐟', confidence: 95 },
  'cá hồi': { category: 'Thịt cá', emoji: '🐟', confidence: 98 },
  'cá thu': { category: 'Thịt cá', emoji: '🐟', confidence: 98 },
  'tôm': { category: 'Thịt cá', emoji: '🦐', confidence: 98 },
  'mực': { category: 'Thịt cá', emoji: '🐟', confidence: 95 },
  'bạch tuộc': { category: 'Thịt cá', emoji: '🐟', confidence: 95 },
  'sườn': { category: 'Thịt cá', emoji: '🍖', confidence: 95 },
  'ba chỉ': { category: 'Thịt cá', emoji: '🥓', confidence: 95 },
  
  // Sữa & trứng
  'sữa': { category: 'Sữa', emoji: '🥛', confidence: 95 },
  'sữa tươi': { category: 'Sữa', emoji: '🥛', confidence: 98 },
  'sữa chua': { category: 'Sữa', emoji: '🥛', confidence: 98 },
  'yaourt': { category: 'Sữa', emoji: '🥛', confidence: 98 },
  'trứng': { category: 'Sữa', emoji: '🥚', confidence: 98 },
  'trứng gà': { category: 'Sữa', emoji: '🥚', confidence: 98 },
  'trứng vịt': { category: 'Sữa', emoji: '🥚', confidence: 98 },
  'bơ': { category: 'Sữa', emoji: '🧈', confidence: 95 },
  'phô mai': { category: 'Sữa', emoji: '🧀', confidence: 98 },
  'pho mát': { category: 'Sữa', emoji: '🧀', confidence: 98 },
  'cheese': { category: 'Sữa', emoji: '🧀', confidence: 98 },
  
  // Trái cây
  'táo': { category: 'Trái cây', emoji: '🍎', confidence: 98 },
  'chuối': { category: 'Trái cây', emoji: '🍌', confidence: 98 },
  'cam': { category: 'Trái cây', emoji: '🍊', confidence: 98 },
  'quýt': { category: 'Trái cây', emoji: '🍊', confidence: 95 },
  'nho': { category: 'Trái cây', emoji: '🍇', confidence: 98 },
  'dâu': { category: 'Trái cây', emoji: '🍓', confidence: 95 },
  'dâu tây': { category: 'Trái cây', emoji: '🍓', confidence: 98 },
  'dưa hấu': { category: 'Trái cây', emoji: '🍉', confidence: 98 },
  'xoài': { category: 'Trái cây', emoji: '🥭', confidence: 98 },
  'ổi': { category: 'Trái cây', emoji: '🍎', confidence: 90 },
  'kiwi': { category: 'Trái cây', emoji: '🥝', confidence: 98 },
  'đào': { category: 'Trái cây', emoji: '🍑', confidence: 95 },
  'lê': { category: 'Trái cây', emoji: '🍎', confidence: 90 },
  'chôm chôm': { category: 'Trái cây', emoji: '🍎', confidence: 90 },
  'vải': { category: 'Trái cây', emoji: '🍎', confidence: 90 },
  'măng cụt': { category: 'Trái cây', emoji: '🍎', confidence: 90 },
  'sầu riêng': { category: 'Trái cây', emoji: '🍎', confidence: 90 },
  
  // Gia dụng
  'nước rửa': { category: 'Gia dụng', emoji: '🧴', confidence: 95 },
  'nước giặt': { category: 'Gia dụng', emoji: '🧴', confidence: 95 },
  'xà phòng': { category: 'Gia dụng', emoji: '🧼', confidence: 98 },
  'xà bông': { category: 'Gia dụng', emoji: '🧼', confidence: 98 },
  'giấy': { category: 'Gia dụng', emoji: '🧻', confidence: 90 },
  'khăn': { category: 'Gia dụng', emoji: '🧻', confidence: 85 },
};

export default function AddManualFoodDialog({ open, onClose, onAdd }: AddManualFoodDialogProps) {
  const [formData, setFormData] = useState<FoodItemInput>({
    name: '',
    category: 'Rau củ',
    emoji: '🥬',
    quantity: '',
    expiry: '',
    location: 'Ngăn chính',
  });

  const [date, setDate] = useState<Date>();
  const [aiPredicting, setAiPredicting] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{ date: Date; days: number; condition: string } | null>(null);
  const [autoDetected, setAutoDetected] = useState(false);
  const [detectionConfidence, setDetectionConfidence] = useState(0);

  // Auto-detect category from food name
  useEffect(() => {
    if (!formData.name || formData.name.length < 2) {
      setAutoDetected(false);
      setDetectionConfidence(0);
      return;
    }

    const timeoutId = setTimeout(() => {
      const foodNameLower = formData.name.toLowerCase().trim();
      
      // Find best match in detection database
      let bestMatch: CategoryDetectionData | null = null;
      let matchedKeyword = '';
      
      for (const [keyword, data] of Object.entries(categoryDetectionDatabase)) {
        if (foodNameLower.includes(keyword) || keyword.includes(foodNameLower)) {
          if (!bestMatch || keyword.length > matchedKeyword.length) {
            bestMatch = data;
            matchedKeyword = keyword;
          }
        }
      }

      if (bestMatch) {
        setFormData(prev => ({
          ...prev,
          category: bestMatch.category,
          emoji: bestMatch.emoji,
        }));
        setAutoDetected(true);
        setDetectionConfidence(bestMatch.confidence);
      }
    }, 500); // Debounce 500ms

    return () => clearTimeout(timeoutId);
  }, [formData.name]);

  const handleCategoryChange = (category: string) => {
    const categoryEmojis = emojiByCategory[category] || ['📦'];
    setFormData({
      ...formData,
      category,
      emoji: categoryEmojis[0],
    });
    // Clear AI suggestion and auto-detection when manually changing
    setAiSuggestion(null);
    setAutoDetected(false);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.quantity || !formData.expiry) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    onAdd(formData);
    
    // Reset form
    setFormData({
      name: '',
      category: 'Rau củ',
      emoji: '🥬',
      quantity: '',
      expiry: '',
      location: 'Ngăn chính',
    });
    setDate(undefined);
    setAiSuggestion(null);
    setAutoDetected(false);
    setDetectionConfidence(0);
    onClose();
  };

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (selectedDate) {
      const formatted = selectedDate.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }).replace(/\//g, '/');
      setFormData({ ...formData, expiry: formatted });
    }
    // Clear AI suggestion when manually selecting date
    setAiSuggestion(null);
  };

  // AI Prediction Logic
  const handleAiPredict = () => {
    if (!formData.name) {
      alert('Vui lòng nhập tên thực phẩm trước!');
      return;
    }

    setAiPredicting(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const foodNameLower = formData.name.toLowerCase().trim();
      
      // Check if food is in database
      let shelfLifeDays = defaultShelfLife[formData.category];
      let condition = 'Bảo quản theo hướng dẫn';
      
      // Find exact or partial match in database
      for (const [key, value] of Object.entries(shelfLifeDatabase)) {
        if (foodNameLower.includes(key) || key.includes(foodNameLower)) {
          shelfLifeDays = value.days;
          condition = value.condition;
          break;
        }
      }

      // Calculate expiry date
      const today = new Date();
      const expiryDate = new Date(today);
      expiryDate.setDate(today.getDate() + shelfLifeDays);

      setAiSuggestion({
        date: expiryDate,
        days: shelfLifeDays,
        condition,
      });

      setAiPredicting(false);
    }, 1200); // Simulate AI processing
  };

  const handleAcceptAiSuggestion = () => {
    if (aiSuggestion) {
      setDate(aiSuggestion.date);
      const formatted = aiSuggestion.date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }).replace(/\//g, '/');
      setFormData({ ...formData, expiry: formatted });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md w-[calc(100vw-2rem)] rounded-3xl max-h-[92vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader className="space-y-1.5">
          <DialogTitle className="text-lg sm:text-xl">Thêm thực phẩm thủ công</DialogTitle>
          <DialogDescription className="text-xs sm:text-sm">
            Nhập thông tin chi tiết về thực phẩm muốn thêm vào tủ lạnh
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 sm:space-y-4">
          {/* Name */}
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="name" className="text-sm">Tên thực phẩm *</Label>
            <Input
              id="name"
              placeholder="VD: Cà chua bi"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                setAiSuggestion(null); // Clear suggestion when name changes
              }}
              className="h-12 sm:h-11 text-base rounded-xl"
            />
          </div>

          {/* Category & Emoji */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-between gap-1">
                <Label className="text-sm">Danh mục *</Label>
                {autoDetected && (
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-[10px] sm:text-xs flex items-center gap-0.5 px-1.5 py-0">
                    <Wand2 className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    <span className="hidden xs:inline">AI </span>{detectionConfidence}%
                  </Badge>
                )}
              </div>
              <Select value={formData.category} onValueChange={handleCategoryChange}>
                <SelectTrigger className="h-12 sm:h-11 rounded-xl text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.emoji} {cat.value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-sm">Biểu tượng</Label>
              <Select value={formData.emoji} onValueChange={(emoji) => setFormData({ ...formData, emoji })}>
                <SelectTrigger className="h-12 sm:h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(emojiByCategory[formData.category] || ['📦']).map((emoji) => (
                    <SelectItem key={emoji} value={emoji}>
                      <span className="text-2xl">{emoji}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Quantity & Location */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="quantity" className="text-sm">Số lượng *</Label>
              <Input
                id="quantity"
                placeholder="VD: 500g, 2 quả"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="h-12 sm:h-11 text-base rounded-xl"
              />
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-sm">Vị trí</Label>
              <Select value={formData.location} onValueChange={(location) => setFormData({ ...formData, location })}>
                <SelectTrigger className="h-12 sm:h-11 rounded-xl text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Expiry Date with AI Prediction */}
          <div className="space-y-1.5 sm:space-y-2">
            <Label className="text-sm">Hạn sử dụng *</Label>
            
            {/* AI Predict Button */}
            <Button
              type="button"
              onClick={handleAiPredict}
              disabled={!formData.name || aiPredicting}
              className="w-full h-12 sm:h-11 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white disabled:opacity-50 rounded-xl text-sm sm:text-base"
            >
              {aiPredicting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  <span className="hidden xs:inline">AI đang phân tích...</span>
                  <span className="xs:hidden">Đang phân tích...</span>
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Dự đoán bằng AI
                </>
              )}
            </Button>

            {/* AI Suggestion Result */}
            {aiSuggestion && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 p-3 sm:p-4 rounded-xl sm:rounded-2xl space-y-2.5 sm:space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                      <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-purple-600 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-purple-900">Gợi ý từ AI</span>
                      <Badge className="bg-purple-600 text-white text-[10px] sm:text-xs px-1.5 py-0">
                        95%
                      </Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 mb-0.5 sm:mb-1">
                      <span className="font-semibold">Hết hạn:</span> {aiSuggestion.date.toLocaleDateString('vi-VN')}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 mb-0.5 sm:mb-1">
                      <span className="font-semibold">Thời hạn:</span> ~{aiSuggestion.days} ngày
                    </p>
                    <p className="text-[11px] sm:text-xs text-gray-600 mt-1.5 sm:mt-2 leading-relaxed">
                      💡 {aiSuggestion.condition}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  onClick={handleAcceptAiSuggestion}
                  className="w-full h-10 sm:h-9 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm"
                >
                  Áp dụng gợi ý này
                </Button>
              </div>
            )}

            {/* Manual Calendar Picker */}
            <div className="pt-1.5 sm:pt-2">
              <p className="text-[11px] sm:text-xs text-gray-500 mb-1.5 sm:mb-2">Hoặc chọn thủ công:</p>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 sm:h-11 justify-start text-left font-normal rounded-xl text-sm sm:text-base"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 flex-shrink-0" />
                    <span className="truncate">{date ? date.toLocaleDateString('vi-VN') : 'Chọn ngày hết hạn'}</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleDateSelect}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Preview */}
          {formData.name && (
            <div className="bg-[#E8F8F0] border border-[#A8E6CF] p-3 sm:p-3.5 rounded-xl sm:rounded-2xl">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="text-2xl sm:text-3xl flex-shrink-0">{formData.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm sm:text-base text-gray-800 truncate">{formData.name}</div>
                  <div className="text-xs sm:text-sm text-gray-600 truncate">
                    {formData.quantity} · {formData.location}
                    {formData.expiry && ` · HSD: ${formData.expiry}`}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-2 sm:pt-3 sticky bottom-0 bg-white/95 backdrop-blur-sm -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 sm:py-4 mt-2 sm:mt-3 border-t">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="h-12 sm:h-10 rounded-xl text-sm sm:text-base"
            >
              Hủy
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a] h-12 sm:h-10 rounded-xl text-sm sm:text-base"
            >
              Thêm vào tủ
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

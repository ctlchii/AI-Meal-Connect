import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Check, Plus } from 'lucide-react';

interface QuickAddDialogProps {
  open: boolean;
  onClose: () => void;
  onAddItems: (items: QuickAddItem[]) => void;
}

interface QuickAddItem {
  id: string;
  name: string;
  category: string;
  emoji: string;
  defaultQuantity: string;
  defaultLocation: string;
}

const popularItems: QuickAddItem[] = [
  // Rau củ
  { id: '1', name: 'Cà chua', category: 'Rau củ', emoji: '🍅', defaultQuantity: '500g', defaultLocation: 'Ngăn rau' },
  { id: '2', name: 'Cà rốt', category: 'Rau củ', emoji: '🥕', defaultQuantity: '300g', defaultLocation: 'Ngăn rau' },
  { id: '3', name: 'Bông cải xanh', category: 'Rau củ', emoji: '🥦', defaultQuantity: '1 bó', defaultLocation: 'Ngăn rau' },
  { id: '4', name: 'Rau muống', category: 'Rau củ', emoji: '🥬', defaultQuantity: '1 bó', defaultLocation: 'Ngăn rau' },
  
  // Thịt cá
  { id: '5', name: 'Ức gà', category: 'Thịt cá', emoji: '🍗', defaultQuantity: '500g', defaultLocation: 'Ngăn đá' },
  { id: '6', name: 'Thịt heo', category: 'Thịt cá', emoji: '🥩', defaultQuantity: '500g', defaultLocation: 'Ngăn đá' },
  { id: '7', name: 'Cá hồi', category: 'Thịt cá', emoji: '🐟', defaultQuantity: '300g', defaultLocation: 'Ngăn đá' },
  
  // Sữa & trứng
  { id: '8', name: 'Trứng gà', category: 'Sữa', emoji: '🥚', defaultQuantity: '10 quả', defaultLocation: 'Khay trứng' },
  { id: '9', name: 'Sữa tươi', category: 'Sữa', emoji: '🥛', defaultQuantity: '1 lít', defaultLocation: 'Cửa tủ' },
  { id: '10', name: 'Bơ', category: 'Sữa', emoji: '🧈', defaultQuantity: '200g', defaultLocation: 'Cửa tủ' },
  
  // Trái cây
  { id: '11', name: 'Táo', category: 'Trái cây', emoji: '🍎', defaultQuantity: '5 quả', defaultLocation: 'Ngăn rau' },
  { id: '12', name: 'Chuối', category: 'Trái cây', emoji: '🍌', defaultQuantity: '1 nải', defaultLocation: 'Ngăn rau' },
  
  // Gia vị thường dùng
  { id: '13', name: 'Tỏi', category: 'Rau củ', emoji: '🧄', defaultQuantity: '1 củ', defaultLocation: 'Tủ bếp' },
  { id: '14', name: 'Hành tây', category: 'Rau củ', emoji: '🧅', defaultQuantity: '3 củ', defaultLocation: 'Tủ bếp' },
];

export default function QuickAddDialog({ open, onClose, onAddItems }: QuickAddDialogProps) {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'Tất cả', emoji: '📦' },
    { id: 'Rau củ', name: 'Rau củ', emoji: '🥬' },
    { id: 'Thịt cá', name: 'Thịt cá', emoji: '🍖' },
    { id: 'Sữa', name: 'Sữa', emoji: '🥛' },
    { id: 'Trái cây', name: 'Trái cây', emoji: '🍎' },
  ];

  const filteredItems = popularItems.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  );

  const toggleItem = (id: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
  };

  const handleAddSelected = () => {
    const itemsToAdd = popularItems.filter(item => selectedItems.has(item.id));
    onAddItems(itemsToAdd);
    setSelectedItems(new Set());
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg rounded-2xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="text-xl">Thêm nhanh thực phẩm</DialogTitle>
          <DialogDescription>
            Chọn các món thường dùng để thêm nhanh vào tủ lạnh
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#E8F8F0] text-gray-800 border-2 border-[#A8E6CF]'
                    : 'bg-white text-gray-600 border-2 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <div className="overflow-y-auto max-h-[50vh] pr-2">
            <div className="grid grid-cols-2 gap-2">
              {filteredItems.map((item) => {
                const isSelected = selectedItems.has(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`relative p-3 rounded-xl transition-all text-left ${
                      isSelected
                        ? 'bg-[#E8F8F0] border-2 border-[#A8E6CF] shadow-sm'
                        : 'bg-white border-2 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-[#A8E6CF] rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                    <div className="text-3xl mb-2">{item.emoji}</div>
                    <div className="text-sm text-gray-800 mb-1">{item.name}</div>
                    <div className="text-xs text-gray-600">{item.defaultQuantity}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          {selectedItems.size > 0 && (
            <Card className="bg-[#FFFBF0] border-[#FFD97D] p-3 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">
                  Đã chọn <span className="font-semibold">{selectedItems.size}</span> món
                </span>
                <Badge className="bg-[#FFD97D] text-[#7a5c1e]">
                  Thêm tất cả
                </Badge>
              </div>
            </Card>
          )}

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button
              onClick={handleAddSelected}
              disabled={selectedItems.size === 0}
              className="bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="h-4 w-4 mr-1" />
              Thêm ({selectedItems.size})
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

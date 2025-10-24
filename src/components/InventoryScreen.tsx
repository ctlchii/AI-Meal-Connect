import { useState } from 'react';
import { Search, Filter, Camera, FileText, Edit, Trash2, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import ReceiptScannerDialog from './ReceiptScannerDialog';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';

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

export default function InventoryScreen() {
  const [showScanner, setShowScanner] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Edit dialog states
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmoji, setEditEmoji] = useState('');
  const [editQuantity, setEditQuantity] = useState('');
  const [editExpiry, setEditExpiry] = useState('');
  const [editCategory, setEditCategory] = useState('');
  
  // Delete dialog states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState<FoodItem | null>(null);

  const [items, setItems] = useState<FoodItem[]>([
    { id: '1', name: 'Cà chua', category: 'Rau củ', emoji: '🍅', quantity: '500g', expiry: '28/10', daysLeft: 3, status: 'warning' },
    { id: '2', name: 'Ức gà', category: 'Thịt cá', emoji: '🍗', quantity: '300g', expiry: '30/10', daysLeft: 5, status: 'fresh' },
    { id: '3', name: 'Sữa tươi', category: 'Sữa', emoji: '🥛', quantity: '1 lít', expiry: '26/10', daysLeft: 1, status: 'critical' },
    { id: '4', name: 'Bông cải', category: 'Rau củ', emoji: '🥦', quantity: '1 bó', expiry: '29/10', daysLeft: 4, status: 'fresh' },
    { id: '5', name: 'Nước rửa chén', category: 'Gia dụng', emoji: '🧴', quantity: '500ml', expiry: '15/11', daysLeft: 20, status: 'fresh' },
    { id: '6', name: 'Trứng', category: 'Sữa', emoji: '🥚', quantity: '10 quả', expiry: '05/11', daysLeft: 10, status: 'fresh' },
    { id: '7', name: 'Cà rốt', category: 'Rau củ', emoji: '🥕', quantity: '300g', expiry: '01/11', daysLeft: 6, status: 'fresh' },
    { id: '8', name: 'Cá hồi', category: 'Thịt cá', emoji: '🐟', quantity: '250g', expiry: '27/10', daysLeft: 2, status: 'warning' },
  ]);

  // Food emojis by category
  const foodEmojis = {
    'Rau củ': ['🍅', '🥦', '🥕', '🥬', '🌽', '🥒', '🧅', '🧄', '🥔', '🍆'],
    'Thịt cá': ['🍗', '🥩', '🐟', '🦐', '🍖', '🥓', '🐔', '🦀', '🦞', '🐠'],
    'Sữa': ['🥛', '🥚', '🧀', '🧈', '🍶'],
    'Gia dụng': ['🧴', '🧼', '🧽', '🧻', '🧹'],
  };

  // Calculate days left and status
  const calculateDaysLeft = (expiryDate: string): { daysLeft: number; status: 'fresh' | 'warning' | 'critical' } => {
    const [day, month] = expiryDate.split('/').map(Number);
    const expiry = new Date(2025, month - 1, day);
    const today = new Date(2025, 9, 25); // Oct 25, 2025
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let status: 'fresh' | 'warning' | 'critical' = 'fresh';
    if (diffDays <= 1) status = 'critical';
    else if (diffDays <= 3) status = 'warning';
    
    return { daysLeft: diffDays, status };
  };

  const handleOpenEdit = (item: FoodItem) => {
    setEditingItem(item);
    setEditName(item.name);
    setEditEmoji(item.emoji);
    setEditQuantity(item.quantity);
    setEditExpiry(item.expiry);
    setEditCategory(item.category);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingItem || !editName || !editQuantity || !editExpiry || !editCategory) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    const { daysLeft, status } = calculateDaysLeft(editExpiry);

    setItems(prev => prev.map(item => 
      item.id === editingItem.id 
        ? {
            ...item,
            name: editName,
            emoji: editEmoji,
            quantity: editQuantity,
            expiry: editExpiry,
            category: editCategory,
            daysLeft,
            status,
          }
        : item
    ));

    toast.success(`Đã cập nhật ${editName}!`);
    setIsEditDialogOpen(false);
  };

  const handleOpenDelete = (item: FoodItem) => {
    setDeletingItem(item);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingItem) {
      setItems(prev => prev.filter(item => item.id !== deletingItem.id));
      toast.success(`Đã xóa ${deletingItem.name} khỏi tủ lạnh`);
      setIsDeleteDialogOpen(false);
      setDeletingItem(null);
    }
  };

  const categories = [
    { id: 'all', name: 'Tất cả', emoji: '📦', count: items.length },
    { id: 'Rau củ', name: 'Rau củ', emoji: '🥬', count: items.filter(i => i.category === 'Rau củ').length },
    { id: 'Thịt cá', name: 'Thịt cá', emoji: '🍖', count: items.filter(i => i.category === 'Thịt cá').length },
    { id: 'Sữa', name: 'Sữa', emoji: '🥛', count: items.filter(i => i.category === 'Sữa').length },
    { id: 'Gia dụng', name: 'Gia dụng', emoji: '🧴', count: items.filter(i => i.category === 'Gia dụng').length },
  ];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-white border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-[#FFFBF0] px-6 pt-12 pb-6">
        <h1 className="text-2xl text-gray-800 mb-6">Quản lý tồn kho</h1>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Tìm thực phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 bg-white border-gray-200 rounded-xl"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => setShowScanner(true)}
            className="h-14 bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a] rounded-xl flex items-center justify-center gap-2"
          >
            <Camera className="h-5 w-5" />
            <span>Quét hóa đơn</span>
          </Button>
          <Button
            className="h-14 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 rounded-xl flex items-center justify-center gap-2"
          >
            <FileText className="h-5 w-5" />
            <span>Nhập tay</span>
          </Button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Categories */}
        <div>
          <h2 className="text-sm text-gray-600 mb-3">DANH MỤC</h2>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all border ${
                  selectedCategory === category.id
                    ? 'bg-[#E8F8F0] border-[#A8E6CF] text-gray-800'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl">{category.emoji}</span>
                <span className="text-sm">{category.name}</span>
                <Badge className={`text-xs ${
                  selectedCategory === category.id
                    ? 'bg-[#A8E6CF] text-[#1a5c3a]'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {category.count}
                </Badge>
              </button>
            ))}
          </div>
        </div>

        {/* Items List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm text-gray-600">
              {filteredItems.length} món
            </h2>
            <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
              <Filter className="h-4 w-4" />
              Sắp xếp
            </button>
          </div>

          <div className="space-y-3">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className={`border ${getStatusBg(item.status)} p-4 rounded-xl shadow-sm`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl flex-shrink-0">{item.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-gray-800 mb-1">{item.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-2">
                      <span>{item.quantity}</span>
                      <span>•</span>
                      <span>HSD: {item.expiry}</span>
                      <span>•</span>
                      <span className={
                        item.status === 'critical' ? 'text-red-600' :
                        item.status === 'warning' ? 'text-orange-600' :
                        'text-green-600'
                      }>
                        Còn {item.daysLeft} ngày
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs"
                        onClick={() => handleOpenEdit(item)}
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Sửa
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => handleOpenDelete(item)}
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Xóa
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-500">Không tìm thấy kết quả</p>
            </div>
          )}
        </div>
      </div>

      {showScanner && (
        <ReceiptScannerDialog
          open={showScanner}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Edit className="h-5 w-5 text-[#8b6914]" />
              <span>Sửa thông tin</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Emoji Selector */}
            <div>
              <Label className="text-gray-700 mb-2 block">Emoji</Label>
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl max-h-32 overflow-y-auto">
                {editCategory && foodEmojis[editCategory as keyof typeof foodEmojis]?.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setEditEmoji(emoji)}
                    className={`text-2xl p-2 rounded-lg transition-all ${
                      editEmoji === emoji 
                        ? 'bg-[#FFD97D] scale-110' 
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div>
              <Label htmlFor="editName" className="text-gray-700 mb-2 block">
                Tên thực phẩm
              </Label>
              <Input
                id="editName"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="rounded-xl"
              />
            </div>

            {/* Category */}
            <div>
              <Label className="text-gray-700 mb-2 block">Danh mục</Label>
              <Select value={editCategory} onValueChange={setEditCategory}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Chọn danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Rau củ">🥬 Rau củ</SelectItem>
                  <SelectItem value="Thịt cá">🍖 Thịt cá</SelectItem>
                  <SelectItem value="Sữa">🥛 Sữa</SelectItem>
                  <SelectItem value="Gia dụng">🧴 Gia dụng</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Quantity */}
            <div>
              <Label htmlFor="editQuantity" className="text-gray-700 mb-2 block">
                Số lượng
              </Label>
              <Input
                id="editQuantity"
                value={editQuantity}
                onChange={(e) => setEditQuantity(e.target.value)}
                placeholder="VD: 500g, 1 lít, 10 quả"
                className="rounded-xl"
              />
            </div>

            {/* Expiry Date */}
            <div>
              <Label htmlFor="editExpiry" className="text-gray-700 mb-2 block">
                Hạn sử dụng
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="editExpiry"
                  value={editExpiry}
                  onChange={(e) => setEditExpiry(e.target.value)}
                  placeholder="DD/MM (VD: 28/10)"
                  className="rounded-xl pl-10"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Định dạng: Ngày/Tháng (VD: 28/10)
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
                className="flex-1 rounded-xl"
              >
                Hủy
              </Button>
              <Button
                onClick={handleSaveEdit}
                className="flex-1 bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a] rounded-xl"
              >
                ✅ Lưu thay đổi
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="max-w-md rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-xl">
              <span className="text-3xl">{deletingItem?.emoji}</span>
              <span>Xóa {deletingItem?.name}?</span>
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base pt-2">
              Bạn có chắc muốn xóa món này khỏi tủ lạnh? Hành động này không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row gap-2">
            <AlertDialogCancel className="flex-1 rounded-xl mt-0">
              Hủy
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-xl"
            >
              🗑️ Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

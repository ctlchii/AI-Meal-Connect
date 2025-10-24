import { useState } from 'react';
import { Search, Filter, Camera, FileText, Edit, Trash2, Plus, Wifi, WifiOff, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import ReceiptScannerDialog from './ReceiptScannerDialog';
import AddManualFoodDialog, { FoodItemInput } from './AddManualFoodDialog';
import QuickAddDialog from './QuickAddDialog';
import { Switch } from './ui/switch';
import { toast } from 'sonner@2.0.3';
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

interface FoodItem {
  id: string;
  name: string;
  category: string;
  emoji: string;
  quantity: string;
  expiry: string;
  daysLeft: number;
  status: 'fresh' | 'warning' | 'critical';
  location: string;
}

export default function PantryScreen() {
  const [showScanner, setShowScanner] = useState(false);
  const [showManualAdd, setShowManualAdd] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [smartFridgeConnected, setSmartFridgeConnected] = useState(true);
  
  // Edit dialog states
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmoji, setEditEmoji] = useState('');
  const [editQuantity, setEditQuantity] = useState('');
  const [editExpiry, setEditExpiry] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editLocation, setEditLocation] = useState('');
  
  // Delete dialog states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState<FoodItem | null>(null);

  const [items, setItems] = useState<FoodItem[]>([
    { id: '1', name: 'Cà chua', category: 'Rau củ', emoji: '🍅', quantity: '500g', expiry: '28/10', daysLeft: 3, status: 'warning', location: 'Ngăn rau' },
    { id: '2', name: 'Ức gà', category: 'Thịt cá', emoji: '🍗', quantity: '300g', expiry: '30/10', daysLeft: 5, status: 'fresh', location: 'Ngăn đá' },
    { id: '3', name: 'Sữa tươi', category: 'Sữa', emoji: '🥛', quantity: '1 lít', expiry: '26/10', daysLeft: 1, status: 'critical', location: 'Cửa tủ' },
    { id: '4', name: 'Bông cải', category: 'Rau củ', emoji: '🥦', quantity: '1 bó', expiry: '29/10', daysLeft: 4, status: 'fresh', location: 'Ngăn rau' },
    { id: '5', name: 'Nước rửa chén', category: 'Gia dụng', emoji: '🧴', quantity: '500ml', expiry: '15/11', daysLeft: 20, status: 'fresh', location: 'Tủ bếp' },
    { id: '6', name: 'Trứng', category: 'Sữa', emoji: '🥚', quantity: '10 quả', expiry: '05/11', daysLeft: 10, status: 'fresh', location: 'Khay trứng' },
    { id: '7', name: 'Cà rốt', category: 'Rau củ', emoji: '🥕', quantity: '300g', expiry: '01/11', daysLeft: 6, status: 'fresh', location: 'Ngăn rau' },
    { id: '8', name: 'Cá hồi', category: 'Thịt cá', emoji: '🐟', quantity: '250g', expiry: '27/10', daysLeft: 2, status: 'warning', location: 'Ngăn đá' },
  ]);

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

  const storageUsage = 75; // % sử dụng

  // Food emojis by category
  const foodEmojis = {
    'Rau củ': ['🍅', '🥦', '🥕', '🥬', '🌽', '🥒', '🧅', '🧄', '🥔', '🍆'],
    'Thịt cá': ['🍗', '🥩', '🐟', '🦐', '🍖', '🥓', '🐔', '🦀', '🦞', '🐠'],
    'Sữa': ['🥛', '🥚', '🧀', '🧈', '🍶'],
    'Gia dụng': ['🧴', '🧼', '🧽', '🧻', '🧹'],
  };

  // Locations in fridge
  const locations = [
    'Ngăn rau',
    'Ngăn đá',
    'Cửa tủ',
    'Khay trứng',
    'Tủ bếp',
    'Ngăn chính',
  ];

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
    setEditLocation(item.location);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingItem || !editName || !editQuantity || !editExpiry || !editCategory || !editLocation) {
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
            location: editLocation,
            daysLeft,
            status,
          }
        : item
    ));

    toast.success(`✅ Đã cập nhật ${editName}!`);
    setIsEditDialogOpen(false);
  };

  const handleOpenDelete = (item: FoodItem) => {
    setDeletingItem(item);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingItem) {
      setItems(prev => prev.filter(item => item.id !== deletingItem.id));
      toast.success(`🗑️ Đã xóa ${deletingItem.name} khỏi tủ lạnh`);
      setIsDeleteDialogOpen(false);
      setDeletingItem(null);
    }
  };

  // Thêm món từ nhập tay
  const handleAddManualItem = (item: FoodItemInput) => {
    const today = new Date();
    const expiryDate = new Date(item.expiry.split('/').reverse().join('-'));
    const daysLeft = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    const newItem: FoodItem = {
      id: Date.now().toString(),
      name: item.name,
      category: item.category,
      emoji: item.emoji,
      quantity: item.quantity,
      expiry: item.expiry.slice(0, 5), // DD/MM
      daysLeft,
      status: daysLeft <= 2 ? 'critical' : daysLeft <= 7 ? 'warning' : 'fresh',
      location: item.location,
    };

    setItems([newItem, ...items]);
    toast.success(`✅ Đã thêm ${item.name} vào tủ lạnh!`);
  };

  // Thêm nhiều món từ quick add
  const handleAddQuickItems = (quickItems: any[]) => {
    const today = new Date();
    const defaultExpiry = new Date(today);
    defaultExpiry.setDate(today.getDate() + 7); // Mặc định hết hạn sau 7 ngày
    
    const newItems: FoodItem[] = quickItems.map(item => ({
      id: Date.now().toString() + Math.random().toString(),
      name: item.name,
      category: item.category,
      emoji: item.emoji,
      quantity: item.defaultQuantity,
      expiry: defaultExpiry.toLocaleDateString('vi-VN').slice(0, 5),
      daysLeft: 7,
      status: 'fresh' as const,
      location: item.defaultLocation,
    }));

    setItems([...newItems, ...items]);
    toast.success(`✅ Đã thêm ${newItems.length} món vào tủ lạnh!`);
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#E8F8F0] to-[#D4F1E3] px-6 pt-12 pb-6">
        <h1 className="text-2xl text-gray-800 mb-4">SmartSync - Tủ lạnh</h1>

        {/* Smart Fridge Connection */}
        <Card className="bg-white/80 backdrop-blur-sm border-none shadow-sm p-4 rounded-xl mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {smartFridgeConnected ? (
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Wifi className="h-5 w-5 text-green-600" />
                </div>
              ) : (
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <WifiOff className="h-5 w-5 text-gray-400" />
                </div>
              )}
              <div>
                <h3 className="text-gray-800 text-sm">
                  {smartFridgeConnected ? 'Tủ lạnh Samsung' : 'Tủ lạnh ảo'}
                </h3>
                <p className="text-xs text-gray-600">
                  {smartFridgeConnected ? 'Đang kết nối' : 'Chưa kết nối'}
                </p>
              </div>
            </div>
            <Switch 
              checked={smartFridgeConnected}
              onCheckedChange={setSmartFridgeConnected}
            />
          </div>
        </Card>

        {/* Storage Usage */}
        <div className="bg-white/80 backdrop-blur-sm border-none shadow-sm p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-700">Dung lượng tủ lạnh</span>
            <span className="text-sm text-gray-600">{storageUsage}%</span>
          </div>
          <Progress value={storageUsage} className="h-2 mb-2" />
          <p className="text-xs text-gray-600">
            {items.length} món · {8 - items.length} chỗ trống
          </p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Tìm thực phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 bg-gray-50 border-gray-200 rounded-xl"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-2">
          <Button
            onClick={() => setShowScanner(true)}
            className="h-16 bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a] rounded-xl flex flex-col items-center justify-center gap-1"
          >
            <Camera className="h-5 w-5" />
            <span className="text-xs">Quét hóa đơn</span>
          </Button>
          <Button
            onClick={() => setShowManualAdd(true)}
            className="h-16 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1"
          >
            <FileText className="h-5 w-5" />
            <span className="text-xs">Nhập tay</span>
          </Button>
          <Button
            onClick={() => setShowQuickAdd(true)}
            className="h-16 bg-[#FFF4E0] hover:bg-[#ffe8c5] text-gray-800 border border-[#FFE8C5] rounded-xl flex flex-col items-center justify-center gap-1"
          >
            <Plus className="h-5 w-5" />
            <span className="text-xs">Thêm nhanh</span>
          </Button>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-xs text-gray-500 mb-3">DANH MỤC</h2>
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
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-gray-800">{item.name}</h3>
                      <Badge className={`text-xs ${
                        item.status === 'critical' ? 'bg-red-500' :
                        item.status === 'warning' ? 'bg-orange-500' :
                        'bg-green-500'
                      } text-white`}>
                        {item.daysLeft}d
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-2">
                      <span>{item.quantity}</span>
                      <span>•</span>
                      <span>📍 {item.location}</span>
                      <span>•</span>
                      <span>HSD: {item.expiry}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs"
                        onClick={() => handleOpenEdit(item)}
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Sửa
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs text-red-600 border-red-200 hover:bg-red-50"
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

      {showManualAdd && (
        <AddManualFoodDialog
          open={showManualAdd}
          onClose={() => setShowManualAdd(false)}
          onAdd={handleAddManualItem}
        />
      )}

      {showQuickAdd && (
        <QuickAddDialog
          open={showQuickAdd}
          onClose={() => setShowQuickAdd(false)}
          onAddItems={handleAddQuickItems}
        />
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl max-h-[90vh] overflow-y-auto">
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

            {/* Location */}
            <div>
              <Label className="text-gray-700 mb-2 block">Vị trí trong tủ</Label>
              <Select value={editLocation} onValueChange={setEditLocation}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Chọn vị trí" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>📍 {loc}</SelectItem>
                  ))}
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

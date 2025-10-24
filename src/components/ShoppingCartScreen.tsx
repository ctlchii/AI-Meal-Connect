import { useState } from 'react';
import { ShoppingCart, Minus, Plus, Sparkles, Trash2, Search, Store, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';

interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  unit: string;
  reason: string;
  category?: string;
}

interface StoreItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  icon: string;
  inStock: boolean;
}

export default function ShoppingCartScreen() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: '1', name: 'Dầu ô liu', quantity: 1, price: 65000, unit: 'chai', reason: 'Thiếu cho món Salad', category: 'Gia vị' },
    { id: '2', name: 'Hạt điều', quantity: 1, price: 45000, unit: 'gói', reason: 'Món mới AI gợi ý', category: 'Đồ khô' },
    { id: '3', name: 'Sữa hạt', quantity: 2, price: 32000, unit: 'hộp', reason: 'Chuẩn bị hết', category: 'Sữa & Đồ uống' },
  ]);

  const [isStoreDialogOpen, setIsStoreDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');

  // Store items database
  const storeItems: StoreItem[] = [
    // Rau củ
    { id: 's1', name: 'Cà chua', price: 25000, unit: 'kg', category: 'Rau củ', icon: '🍅', inStock: true },
    { id: 's2', name: 'Cà rốt', price: 20000, unit: 'kg', category: 'Rau củ', icon: '🥕', inStock: true },
    { id: 's3', name: 'Rau muống', price: 15000, unit: 'bó', category: 'Rau củ', icon: '🥬', inStock: true },
    { id: 's4', name: 'Hành tây', price: 18000, unit: 'kg', category: 'Rau củ', icon: '🧅', inStock: true },
    { id: 's5', name: 'Khoai tây', price: 22000, unit: 'kg', category: 'Rau củ', icon: '🥔', inStock: true },
    
    // Thịt cá
    { id: 's6', name: 'Thịt gà', price: 85000, unit: 'kg', category: 'Thịt & Cá', icon: '🍗', inStock: true },
    { id: 's7', name: 'Thịt heo', price: 95000, unit: 'kg', category: 'Thịt & Cá', icon: '🥩', inStock: true },
    { id: 's8', name: 'Cá hồi', price: 180000, unit: 'kg', category: 'Thịt & Cá', icon: '🐟', inStock: true },
    { id: 's9', name: 'Tôm sú', price: 220000, unit: 'kg', category: 'Thịt & Cá', icon: '🦐', inStock: true },
    
    // Trứng & Sữa
    { id: 's10', name: 'Trứng gà', price: 35000, unit: 'vỉ 10 quả', category: 'Trứng & Sữa', icon: '🥚', inStock: true },
    { id: 's11', name: 'Sữa tươi', price: 28000, unit: 'hộp 1L', category: 'Trứng & Sữa', icon: '🥛', inStock: true },
    { id: 's12', name: 'Phô mai', price: 45000, unit: 'hộp', category: 'Trứng & Sữa', icon: '🧀', inStock: true },
    
    // Gia vị
    { id: 's13', name: 'Dầu ăn', price: 42000, unit: 'chai 1L', category: 'Gia vị', icon: '🫗', inStock: true },
    { id: 's14', name: 'Nước mắm', price: 35000, unit: 'chai', category: 'Gia vị', icon: '🧂', inStock: true },
    { id: 's15', name: 'Tương ớt', price: 18000, unit: 'chai', category: 'Gia vị', icon: '🌶️', inStock: true },
    
    // Đồ khô
    { id: 's16', name: 'Gạo ST25', price: 28000, unit: 'kg', category: 'Đồ khô', icon: '🌾', inStock: true },
    { id: 's17', name: 'Mì ý', price: 25000, unit: 'gói 500g', category: 'Đồ khô', icon: '🍝', inStock: true },
    { id: 's18', name: 'Hạt điều', price: 45000, unit: 'gói 100g', category: 'Đồ khô', icon: '🥜', inStock: true },
    
    // Đồ uống
    { id: 's19', name: 'Nước cam', price: 32000, unit: 'chai 1L', category: 'Đồ uống', icon: '🍊', inStock: true },
    { id: 's20', name: 'Nước lọc', price: 8000, unit: 'chai 1.5L', category: 'Đồ uống', icon: '💧', inStock: true },
  ];

  const categories = ['Tất cả', 'Rau củ', 'Thịt & Cá', 'Trứng & Sữa', 'Gia vị', 'Đồ khô', 'Đồ uống'];

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const addStoreItemToCart = (storeItem: StoreItem) => {
    const existingItem = cartItems.find(item => item.name === storeItem.name);
    
    if (existingItem) {
      // Increase quantity if already in cart
      updateQuantity(existingItem.id, 1);
    } else {
      // Add new item
      const newItem: CartItem = {
        id: Date.now().toString(),
        name: storeItem.name,
        quantity: 1,
        price: storeItem.price,
        unit: storeItem.unit,
        reason: 'Tự thêm từ siêu thị',
        category: storeItem.category,
      };
      setCartItems([...cartItems, newItem]);
    }
  };

  const filteredStoreItems = storeItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = total > 100000 ? 0 : 15000;
  const finalTotal = total + shippingFee;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFBF0] via-white to-[#E8F8F0] pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#FFE8C5] to-[#FFF4E0] px-6 pt-12 pb-6 rounded-b-3xl shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFD97D] to-[#FFE8C5] flex items-center justify-center shadow-md">
            <ShoppingCart className="h-6 w-6 text-gray-800" />
          </div>
          <div>
            <h1 className="text-2xl text-gray-800">SmartCart</h1>
            <p className="text-sm text-gray-600">Giỏ hàng thông minh</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* AI Suggestion */}
        <Card className="bg-gradient-to-r from-[#E8F8F0] to-[#A8E6CF]/30 border-[#A8E6CF]/50 p-4 rounded-2xl shadow-sm">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-5 w-5 text-[#2d7a52]" />
            </div>
            <div>
              <h3 className="text-gray-800 mb-1">AI tự động thêm vào giỏ</h3>
              <p className="text-sm text-gray-600">
                Dựa trên công thức nấu ăn và món sắp hết trong tủ lạnh
              </p>
            </div>
          </div>
        </Card>

        {/* Add from Store Button */}
        <Dialog open={isStoreDialogOpen} onOpenChange={setIsStoreDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="w-full h-14 bg-gradient-to-r from-[#A8E6CF] to-[#8fd9b8] hover:from-[#8fd9b8] hover:to-[#7dd4b0] 
                text-gray-800 rounded-2xl shadow-md hover:shadow-lg transition-all"
            >
              <Store className="h-5 w-5 mr-2" />
              Chọn món từ siêu thị
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] p-0 gap-0 rounded-2xl bg-[#F8F9FA] overflow-hidden">
            {/* Accessible Title & Description (hidden visually) */}
            <DialogTitle className="sr-only">Chọn món từ siêu thị</DialogTitle>
            <DialogDescription className="sr-only">
              Tìm kiếm và chọn món ăn từ danh sách siêu thị để thêm vào giỏ hàng
            </DialogDescription>

            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg text-gray-800" aria-hidden="true">Chọn món từ siêu thị</h2>
                <button
                  onClick={() => setIsStoreDialogOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Đóng"
                >
                  <X className="h-4 w-4 text-gray-500" />
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="px-5 py-3 bg-white">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A8E6CF]" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm món ăn..."
                  className="pl-10 h-10 rounded-full border-2 border-[#A8E6CF]/40 focus:border-[#A8E6CF] 
                    bg-[#F8F9FA] focus:bg-white transition-all text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="h-3 w-3 text-gray-400" />
                  </button>
                )}
              </div>
            </div>

            {/* Categories */}
            <div className="px-5 py-2 bg-white border-b border-gray-100">
              <ScrollArea className="w-full">
                <div className="flex gap-2 pb-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-all ${
                        selectedCategory === cat
                          ? 'bg-[#A8E6CF] text-gray-800'
                          : 'bg-[#F0F0F0] text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Store Items Grid */}
            <ScrollArea className="flex-1 px-5 py-3 max-h-[calc(90vh-240px)]">
              <div className="grid grid-cols-2 gap-2.5 pb-3">
                {filteredStoreItems.map((item) => {
                  const cartItem = cartItems.find(cartItem => cartItem.name === item.name);
                  const quantityInCart = cartItem?.quantity || 0;
                  
                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-sm transition-all"
                    >
                      {/* Icon Section */}
                      <div className="bg-gradient-to-br from-[#F8F9FA] to-[#E8F8F0] py-4 flex items-center justify-center">
                        <span className="text-5xl">{item.icon}</span>
                      </div>
                      
                      {/* Info Section */}
                      <div className="p-3">
                        <h3 className="text-sm text-gray-800 mb-1.5 min-h-[2rem] line-clamp-2">{item.name}</h3>
                        <p className="text-xs text-gray-600 mb-2.5">
                          {item.price.toLocaleString()}đ<span className="text-gray-400">/{item.unit}</span>
                        </p>
                        
                        {/* Add Button */}
                        {quantityInCart > 0 ? (
                          <div className="flex items-center gap-1.5">
                            <Button
                              onClick={() => addStoreItemToCart(item)}
                              size="sm"
                              className="flex-1 rounded-full bg-[#FFE8C5] hover:bg-[#FFD97D] text-gray-800 h-8 shadow-none text-xs px-2"
                            >
                              <Plus className="h-3 w-3 mr-0.5" />
                              Thêm
                            </Button>
                            <div className="px-2 py-1 rounded-full bg-[#A8E6CF] text-gray-800 text-xs flex items-center gap-0.5 min-w-[2rem] justify-center">
                              {quantityInCart}
                            </div>
                          </div>
                        ) : (
                          <Button
                            onClick={() => addStoreItemToCart(item)}
                            size="sm"
                            className="w-full rounded-full bg-[#A8E6CF] hover:bg-[#8fd9b8] text-gray-800 h-8 shadow-none text-xs"
                          >
                            <Plus className="h-3 w-3 mr-0.5" />
                            Thêm
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {filteredStoreItems.length === 0 && (
                  <div className="col-span-2 text-center py-8 bg-white rounded-xl">
                    <div className="text-5xl mb-2">🔍</div>
                    <p className="text-sm text-gray-600">Không tìm thấy món nào</p>
                    <p className="text-xs text-gray-500 mt-1">Thử từ khóa khác nhé!</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>

        {/* Cart Items */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm text-gray-600">
              GIỎ HÀNG ({cartItems.length} MÓN)
            </h2>
            {cartItems.length > 0 && (
              <button
                onClick={() => setCartItems([])}
                className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
              >
                <Trash2 className="h-3 w-3" />
                Xóa tất cả
              </button>
            )}
          </div>

          {cartItems.length === 0 ? (
            <Card className="border-2 border-dashed border-gray-300 p-8 rounded-2xl text-center">
              <div className="text-5xl mb-3">🛒</div>
              <p className="text-gray-600 mb-1">Giỏ hàng trống</p>
              <p className="text-sm text-gray-500">Thêm món từ siêu thị nhé!</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <Card
                  key={item.id}
                  className="border border-gray-200 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-gray-800">{item.name}</h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-600 mb-2 flex items-center gap-1">
                        💡 {item.reason}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">
                          {item.price.toLocaleString()}đ/{item.unit}
                        </span>
                        
                        {/* Quantity Control */}
                        <div className="flex items-center gap-2 bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-1 shadow-sm">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-all"
                          >
                            <Minus className="h-4 w-4 text-gray-700" />
                          </button>
                          <span className="w-10 text-center text-gray-800">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-all"
                          >
                            <Plus className="h-4 w-4 text-gray-700" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Subtotal for this item */}
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Thành tiền:</span>
                          <span className="text-gray-800">
                            {(item.price * item.quantity).toLocaleString()}đ
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <>
            {/* Summary */}
            <Card className="border border-gray-200 p-5 rounded-2xl shadow-md bg-gradient-to-br from-white to-gray-50">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-xl">💰</span>
                Tổng thanh toán
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-700">
                  <span>Tạm tính ({cartItems.length} món)</span>
                  <span>{total.toLocaleString()}đ</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Phí vận chuyển</span>
                  <span className={shippingFee === 0 ? 'text-green-600' : ''}>
                    {shippingFee === 0 ? '🎉 Miễn phí' : shippingFee.toLocaleString() + 'đ'}
                  </span>
                </div>
                {shippingFee === 0 && (
                  <div className="text-xs text-green-600 bg-green-50 p-2 rounded-lg">
                    ✅ Miễn phí vận chuyển cho đơn trên 100k
                  </div>
                )}
                {total < 100000 && (
                  <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded-lg">
                    💡 Thêm {(100000 - total).toLocaleString()}đ để được miễn phí ship!
                  </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between text-lg text-gray-800 bg-[#E8F8F0] p-3 rounded-xl">
                  <span>Tổng cộng</span>
                  <span className="font-semibold text-[#2d7a52]">{finalTotal.toLocaleString()}đ</span>
                </div>
              </div>
            </Card>

            {/* Retailer Selection */}
            <div>
              <h3 className="text-sm text-gray-600 mb-3">CHỌN CỬA HÀNG</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-4 border-2 border-[#A8E6CF] bg-gradient-to-br from-[#E8F8F0] to-white rounded-2xl text-left shadow-sm hover:shadow-md transition-all">
                  <div className="text-3xl mb-2">🏪</div>
                  <div className="text-sm text-gray-800">Winmart</div>
                  <div className="text-xs text-gray-600">⚡ Giao trong 30 phút</div>
                  <Badge className="mt-2 bg-[#A8E6CF]/30 text-[#2d7a52] border-[#A8E6CF]/50 text-xs">
                    Đang chọn
                  </Badge>
                </button>
                <button className="p-4 border-2 border-gray-200 bg-white rounded-2xl text-left hover:bg-gray-50 transition-all">
                  <div className="text-3xl mb-2">🛒</div>
                  <div className="text-sm text-gray-800">VinMart</div>
                  <div className="text-xs text-gray-600">🚚 Giao trong 45 phút</div>
                  <Badge variant="outline" className="mt-2 text-xs">
                    Click để chọn
                  </Badge>
                </button>
              </div>
            </div>

            {/* Checkout Button */}
            <Button className="w-full h-16 bg-gradient-to-r from-[#FFD97D] to-[#FFE8C5] hover:from-[#ffd164] hover:to-[#ffd9a8] 
              text-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all text-lg">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Đặt hàng ngay · {finalTotal.toLocaleString()}đ
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

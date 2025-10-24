import { useState } from 'react';
import { Bell, User, Globe, Shield, HelpCircle, Heart, LogOut, ChevronRight, Star, Mail, FileText, Lock } from 'lucide-react';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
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

export default function SettingsScreen() {
  // Notification states
  const [expiryNotification, setExpiryNotification] = useState(true);
  const [mealSuggestionNotification, setMealSuggestionNotification] = useState(true);
  const [lowStockNotification, setLowStockNotification] = useState(false);

  // Dialog states
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [showLanguageDialog, setShowLanguageDialog] = useState(false);
  const [showPrivacyDialog, setShowPrivacyDialog] = useState(false);
  const [showHelpDialog, setShowHelpDialog] = useState(false);
  const [showRateDialog, setShowRateDialog] = useState(false);
  const [showTermsDialog, setShowTermsDialog] = useState(false);
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  // Profile states
  const [userName, setUserName] = useState('Người dùng');
  const [userEmail, setUserEmail] = useState('user@email.com');
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  // Language state
  const [language, setLanguage] = useState('vi');

  // Rating state
  const [rating, setRating] = useState(0);

  // Notification handlers
  const handleExpiryNotificationChange = (checked: boolean) => {
    setExpiryNotification(checked);
    toast.success(checked ? '🔔 Đã bật nhắc hạn sử dụng' : '🔕 Đã tắt nhắc hạn sử dụng');
  };

  const handleMealSuggestionChange = (checked: boolean) => {
    setMealSuggestionNotification(checked);
    toast.success(checked ? '🔔 Đã bật gợi ý món ăn' : '🔕 Đã tắt gợi ý món ăn');
  };

  const handleLowStockChange = (checked: boolean) => {
    setLowStockNotification(checked);
    toast.success(checked ? '🔔 Đã bật thông báo tồn kho thấp' : '🔕 Đã tắt thông báo tồn kho thấp');
  };

  // Profile handlers
  const handleOpenProfile = () => {
    setEditName(userName);
    setEditEmail(userEmail);
    setShowProfileDialog(true);
  };

  const handleSaveProfile = () => {
    if (!editName || !editEmail) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }
    setUserName(editName);
    setUserEmail(editEmail);
    toast.success('✅ Đã cập nhật hồ sơ cá nhân!');
    setShowProfileDialog(false);
  };

  // Language handler
  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    toast.success('✅ Đã thay đổi ngôn ngữ!');
    setShowLanguageDialog(false);
  };

  // Rating handler
  const handleSubmitRating = () => {
    if (rating === 0) {
      toast.error('Vui lòng chọn số sao đánh giá');
      return;
    }
    toast.success(`⭐ Cảm ơn bạn đã đánh giá ${rating} sao!`);
    setShowRateDialog(false);
    setRating(0);
  };

  // Logout handler
  const handleLogout = () => {
    toast.success('👋 Đã đăng xuất!');
    setShowLogoutDialog(false);
    // In real app, would redirect to login
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-[#E8F8F0] px-6 pt-12 pb-8">
        <h1 className="text-2xl text-gray-800 mb-6">Cài đặt</h1>

        {/* Profile Card */}
        <Card className="bg-white border-gray-200 p-4 rounded-xl shadow-sm">
          <button
            onClick={handleOpenProfile}
            className="flex items-center gap-4 w-full text-left"
          >
            <div className="w-14 h-14 bg-[#A8E6CF] rounded-full flex items-center justify-center text-2xl">
              👤
            </div>
            <div className="flex-1">
              <h3 className="text-gray-800">{userName}</h3>
              <p className="text-sm text-gray-600">{userEmail}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </button>
        </Card>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Notifications */}
        <div>
          <h2 className="text-xs text-gray-500 mb-3">THÔNG BÁO</h2>
          <Card className="bg-white border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                    <Bell className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <div className="text-gray-800 text-sm">Nhắc hạn sử dụng</div>
                    <div className="text-xs text-gray-600">Khi thực phẩm sắp hết hạn</div>
                  </div>
                </div>
                <Switch 
                  checked={expiryNotification}
                  onCheckedChange={handleExpiryNotificationChange}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FFFBF0] rounded-xl flex items-center justify-center">
                    <span className="text-xl">🍳</span>
                  </div>
                  <div>
                    <div className="text-gray-800 text-sm">Gợi ý món ăn</div>
                    <div className="text-xs text-gray-600">Mỗi sáng 9:00</div>
                  </div>
                </div>
                <Switch 
                  checked={mealSuggestionNotification}
                  onCheckedChange={handleMealSuggestionChange}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center">
                    <span className="text-xl">📦</span>
                  </div>
                  <div>
                    <div className="text-gray-800 text-sm">Tồn kho thấp</div>
                    <div className="text-xs text-gray-600">Khi nguyên liệu sắp hết</div>
                  </div>
                </div>
                <Switch 
                  checked={lowStockNotification}
                  onCheckedChange={handleLowStockChange}
                />
              </div>
            </div>
          </Card>
        </div>

        {/* General */}
        <div>
          <h2 className="text-xs text-gray-500 mb-3">CÀI ĐẶT CHUNG</h2>
          <Card className="bg-white border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <button 
              onClick={handleOpenProfile}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F8F0] rounded-xl flex items-center justify-center">
                  <User className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="text-gray-800 text-sm">Hồ sơ cá nhân</div>
                  <div className="text-xs text-gray-600">Chỉnh sửa thông tin tài khoản</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </button>

            <Separator />

            <button 
              onClick={() => setShowLanguageDialog(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Globe className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="text-gray-800 text-sm">Ngôn ngữ</div>
                  <div className="text-xs text-gray-600">
                    {language === 'vi' ? 'Tiếng Việt' : 'English'}
                  </div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </button>

            <Separator />

            <button 
              onClick={() => setShowPrivacyDialog(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                  <Shield className="h-5 w-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <div className="text-gray-800 text-sm">Quyền riêng tư</div>
                  <div className="text-xs text-gray-600">Bảo mật dữ liệu cá nhân</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </button>
          </Card>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-xs text-gray-500 mb-3">HỖ TRỢ</h2>
          <Card className="bg-white border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <button 
              onClick={() => setShowHelpDialog(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FFF4E0] rounded-xl flex items-center justify-center">
                  <HelpCircle className="h-5 w-5 text-orange-600" />
                </div>
                <div className="text-left">
                  <div className="text-gray-800 text-sm">Trợ giúp</div>
                  <div className="text-xs text-gray-600">FAQ & hướng dẫn sử dụng</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </button>

            <Separator />

            <button 
              onClick={() => setShowRateDialog(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center">
                  <Heart className="h-5 w-5 text-pink-600" />
                </div>
                <div className="text-left">
                  <div className="text-gray-800 text-sm">Đánh giá ứng dụng</div>
                  <div className="text-xs text-gray-600">Chia sẻ trải nghiệm của bạn</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </button>
          </Card>
        </div>

        {/* About */}
        <Card className="bg-[#FFFBF0] border-[#FFD97D] p-6 rounded-xl text-center shadow-sm">
          <div className="text-5xl mb-3">🤖</div>
          <h3 className="text-lg text-gray-800 mb-1">AI Meal Connect</h3>
          <p className="text-sm text-gray-600 mb-3">Phiên bản 1.0.0</p>
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">
            Quản lý thực phẩm thông minh<br />
            Giảm lãng phí · Ăn ngon hơn
          </p>
          <div className="flex justify-center gap-3 text-xs text-gray-500">
            <button 
              onClick={() => setShowTermsDialog(true)}
              className="hover:text-gray-700"
            >
              Điều khoản
            </button>
            <span>•</span>
            <button 
              onClick={() => setShowPrivacyDialog(true)}
              className="hover:text-gray-700"
            >
              Bảo mật
            </button>
            <span>•</span>
            <button 
              onClick={() => setShowContactDialog(true)}
              className="hover:text-gray-700"
            >
              Liên hệ
            </button>
          </div>
        </Card>

        {/* Logout */}
        <button 
          onClick={() => setShowLogoutDialog(true)}
          className="w-full p-4 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Đăng xuất</span>
        </button>
      </div>

      {/* Profile Dialog */}
      <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <User className="h-5 w-5 text-green-600" />
              <span>Hồ sơ cá nhân</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-[#A8E6CF] rounded-full flex items-center justify-center text-4xl">
                👤
              </div>
            </div>

            <div>
              <Label htmlFor="userName" className="text-gray-700 mb-2 block">
                Tên hiển thị
              </Label>
              <Input
                id="userName"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="rounded-xl"
                placeholder="Nhập tên của bạn"
              />
            </div>

            <div>
              <Label htmlFor="userEmail" className="text-gray-700 mb-2 block">
                Email
              </Label>
              <Input
                id="userEmail"
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="rounded-xl"
                placeholder="email@example.com"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setShowProfileDialog(false)}
                className="flex-1 rounded-xl"
              >
                Hủy
              </Button>
              <Button
                onClick={handleSaveProfile}
                className="flex-1 bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a] rounded-xl"
              >
                ✅ Lưu
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Language Dialog */}
      <Dialog open={showLanguageDialog} onOpenChange={setShowLanguageDialog}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Globe className="h-5 w-5 text-blue-600" />
              <span>Chọn ngôn ngữ</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-3">
            <button
              onClick={() => handleLanguageChange('vi')}
              className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                language === 'vi'
                  ? 'border-[#A8E6CF] bg-[#E8F8F0]'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🇻🇳</span>
                <div>
                  <div className="text-gray-800">Tiếng Việt</div>
                  <div className="text-xs text-gray-600">Vietnamese</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => handleLanguageChange('en')}
              className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                language === 'en'
                  ? 'border-[#A8E6CF] bg-[#E8F8F0]'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🇬🇧</span>
                <div>
                  <div className="text-gray-800">English</div>
                  <div className="text-xs text-gray-600">Tiếng Anh</div>
                </div>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Privacy Dialog */}
      <Dialog open={showPrivacyDialog} onOpenChange={setShowPrivacyDialog}>
        <DialogContent className="max-w-md rounded-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Shield className="h-5 w-5 text-purple-600" />
              <span>Quyền riêng tư & Bảo mật</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-purple-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-gray-800 mb-1">Cam kết bảo mật</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Chúng tôi cam kết bảo vệ dữ liệu cá nhân của bạn theo tiêu chuẩn cao nhất.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm text-gray-700">Dữ liệu được thu thập:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Thông tin tủ lạnh và thực phẩm</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Lịch sử món ăn và sở thích</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Thông tin dinh dưỡng gia đình</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm text-gray-700">Quyền của bạn:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Xem và tải xuống dữ liệu</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Xóa tài khoản và dữ liệu</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Kiểm soát chia sẻ thông tin</span>
                </li>
              </ul>
            </div>

            <Button
              onClick={() => setShowPrivacyDialog(false)}
              className="w-full bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-xl"
            >
              Đã hiểu
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Help Dialog */}
      <Dialog open={showHelpDialog} onOpenChange={setShowHelpDialog}>
        <DialogContent className="max-w-md rounded-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <HelpCircle className="h-5 w-5 text-orange-600" />
              <span>Trợ giúp</span>
            </DialogTitle>
            <DialogDescription>
              Câu hỏi thường gặp
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-[#FFF4E0] p-4 rounded-xl">
              <h4 className="text-gray-800 mb-2">❓ Làm sao để kết nối tủ lạnh?</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Vào màn hình SmartSync, bật công tắc kết nối và làm theo hướng dẫn trên tủ lạnh.
              </p>
            </div>

            <div className="bg-[#FFF4E0] p-4 rounded-xl">
              <h4 className="text-gray-800 mb-2">❓ AI gợi ý món ăn như thế nào?</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                AI phân tích thực phẩm trong tủ, sở thích ăn uống và dinh dưỡng gia đình để gợi ý món phù hợp.
              </p>
            </div>

            <div className="bg-[#FFF4E0] p-4 rounded-xl">
              <h4 className="text-gray-800 mb-2">❓ Làm sao để tiết kiệm thực phẩm?</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Vào màn hình "Tiết kiệm" để xem món sắp hết hạn và công thức chế biến sáng tạo.
              </p>
            </div>

            <div className="bg-[#FFF4E0] p-4 rounded-xl">
              <h4 className="text-gray-800 mb-2">❓ Quét hóa đơn có chính xác không?</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                AI quét hóa đơn với độ chính xác cao, bạn có thể xem lại và chỉnh sửa trước khi lưu.
              </p>
            </div>

            <Button
              onClick={() => setShowHelpDialog(false)}
              className="w-full bg-[#FFE8C5] hover:bg-[#ffd97d] text-gray-800 rounded-xl"
            >
              Đóng
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Rate App Dialog */}
      <Dialog open={showRateDialog} onOpenChange={setShowRateDialog}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Heart className="h-5 w-5 text-pink-600" />
              <span>Đánh giá ứng dụng</span>
            </DialogTitle>
            <DialogDescription>
              Trải nghiệm của bạn thế nào?
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="transition-all"
                >
                  <Star
                    className={`h-10 w-10 ${
                      star <= rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {rating > 0 && (
              <div className="text-center text-gray-600">
                {rating === 5 && '🤩 Tuyệt vời!'}
                {rating === 4 && '😊 Rất hài lòng!'}
                {rating === 3 && '😐 Tạm ổn'}
                {rating === 2 && '😕 Cần cải thiện'}
                {rating === 1 && '😞 Chưa tốt'}
              </div>
            )}

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setShowRateDialog(false);
                  setRating(0);
                }}
                className="flex-1 rounded-xl"
              >
                Để sau
              </Button>
              <Button
                onClick={handleSubmitRating}
                className="flex-1 bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-xl"
              >
                ⭐ Gửi đánh giá
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Terms Dialog */}
      <Dialog open={showTermsDialog} onOpenChange={setShowTermsDialog}>
        <DialogContent className="max-w-md rounded-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <FileText className="h-5 w-5 text-gray-600" />
              <span>Điều khoản sử dụng</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 text-sm text-gray-600">
            <p className="leading-relaxed">
              Chào mừng bạn đến với AI Meal Connect. Bằng việc sử dụng ứng dụng, bạn đồng ý với các điều khoản sau:
            </p>

            <div>
              <h4 className="text-gray-800 mb-2">1. Sử dụng dịch vụ</h4>
              <p className="leading-relaxed">
                Ứng dụng cung cấp công cụ quản lý thực phẩm và gợi ý món ăn dựa trên AI. Bạn cam kết sử dụng đúng mục đích.
              </p>
            </div>

            <div>
              <h4 className="text-gray-800 mb-2">2. Trách nhiệm người dùng</h4>
              <p className="leading-relaxed">
                Bạn chịu trách nhiệm về tính chính xác của thông tin nhập vào và quyết định sử dụng thực phẩm.
              </p>
            </div>

            <div>
              <h4 className="text-gray-800 mb-2">3. Giới hạn trách nhiệm</h4>
              <p className="leading-relaxed">
                Gợi ý từ AI mang tính tham khảo. Vui lòng kiểm tra kỹ thực phẩm trước khi sử dụng.
              </p>
            </div>

            <Button
              onClick={() => setShowTermsDialog(false)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl"
            >
              Đóng
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Mail className="h-5 w-5 text-blue-600" />
              <span>Liên hệ chúng tôi</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="text-sm text-gray-700">Email hỗ trợ</div>
                  <div className="text-gray-800">support@aimealconnect.com</div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">💬</span>
                <div>
                  <div className="text-sm text-gray-700">Hotline</div>
                  <div className="text-gray-800">1900-xxxx-xx</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Thời gian làm việc: 8:00 - 22:00 (T2-CN)
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏢</span>
                <div>
                  <div className="text-sm text-gray-700">Địa chỉ</div>
                  <div className="text-gray-800 text-sm">
                    Tp. Hồ Chí Minh, Việt Nam
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={() => setShowContactDialog(false)}
              className="w-full bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-xl"
            >
              Đóng
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent className="max-w-md rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-xl">
              <LogOut className="h-5 w-5 text-red-500" />
              <span>Đăng xuất?</span>
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base pt-2">
              Bạn có chắc muốn đăng xuất khỏi tài khoản?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row gap-2">
            <AlertDialogCancel className="flex-1 rounded-xl mt-0">
              Hủy
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-xl"
            >
              Đăng xuất
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

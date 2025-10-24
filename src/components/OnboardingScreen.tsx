import { Button } from './ui/button';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Mascot Illustration */}
        <div className="relative">
          <div className="w-40 h-40 mx-auto bg-[#E8F8F0] rounded-full flex items-center justify-center">
            <div className="text-7xl">🤖</div>
          </div>
          <div className="absolute -top-2 -right-2 text-4xl">✨</div>
        </div>

        {/* Welcome Text */}
        <div className="space-y-3">
          <h1 className="text-3xl text-gray-800">
            AI Meal Connect
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Quản lý tủ lạnh thông minh<br />
            Gợi ý món ăn · Không lãng phí
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3 text-left">
          <div className="flex items-start gap-4 bg-[#E8F8F0] p-4 rounded-xl">
            <div className="text-3xl flex-shrink-0">📸</div>
            <div>
              <div className="text-gray-800 mb-1">Quét hóa đơn tự động</div>
              <div className="text-sm text-gray-600">Chụp hóa đơn và nhập ngay vào tủ lạnh ảo</div>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-[#FFF4E0] p-4 rounded-xl">
            <div className="text-3xl flex-shrink-0">⏰</div>
            <div>
              <div className="text-gray-800 mb-1">Nhắc hạn sử dụng</div>
              <div className="text-sm text-gray-600">Thông báo khi thực phẩm sắp hết hạn</div>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-[#FFFBF0] p-4 rounded-xl">
            <div className="text-3xl flex-shrink-0">🍳</div>
            <div>
              <div className="text-gray-800 mb-1">Gợi ý món ăn AI</div>
              <div className="text-sm text-gray-600">Tạo công thức từ nguyên liệu có sẵn</div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onComplete}
          className="w-full h-14 text-lg bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a]"
        >
          Bắt đầu sử dụng
        </Button>

        <p className="text-xs text-gray-400">
          Miễn phí · Dễ sử dụng
        </p>
      </div>
    </div>
  );
}

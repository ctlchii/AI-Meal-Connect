import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Camera, Upload, CheckCircle, Loader2 } from 'lucide-react';
import { Card } from './ui/card';

interface ReceiptScannerDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function ReceiptScannerDialog({ open, onClose }: ReceiptScannerDialogProps) {
  const [step, setStep] = useState<'upload' | 'processing' | 'result'>('upload');
  const [scannedItems] = useState([
    { name: 'Cà chua bi', quantity: '500g', expiry: '28/10/2025', emoji: '🍅' },
    { name: 'Ức gà phi lê', quantity: '300g', expiry: '30/10/2025', emoji: '🍗' },
    { name: 'Sữa tươi TH', quantity: '1 lít', expiry: '26/10/2025', emoji: '🥛' },
  ]);

  const handleUpload = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('result');
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl text-center">
            {step === 'upload' && 'Quét hóa đơn'}
            {step === 'processing' && 'Đang xử lý...'}
            {step === 'result' && 'Hoàn thành!'}
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-gray-600">
            {step === 'upload' && 'Chụp hoặc tải lên hóa đơn để tự động nhập vào tủ lạnh'}
            {step === 'processing' && 'Vui lòng đợi trong giây lát'}
            {step === 'result' && 'Kiểm tra và lưu vào tủ lạnh của bạn'}
          </DialogDescription>
        </DialogHeader>

        {step === 'upload' && (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50">
              <div className="text-6xl mb-4">📄</div>
              <p className="text-gray-600 mb-6">
                Chụp ảnh hoặc tải lên hóa đơn từ siêu thị
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handleUpload}
                  className="bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a]"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Chụp ảnh
                </Button>
                <Button
                  onClick={handleUpload}
                  variant="outline"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Tải lên
                </Button>
              </div>
            </div>

            <div className="bg-[#FFFBF0] border border-[#FFD97D] rounded-xl p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">💡 Lưu ý:</span> Chụp ở nơi sáng và đảm bảo chữ rõ ràng để AI nhận diện chính xác
              </p>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="py-8 text-center">
            <Loader2 className="h-16 w-16 mx-auto text-[#A8E6CF] animate-spin mb-4" />
            <h3 className="text-lg text-gray-800 mb-2">Đang phân tích hóa đơn</h3>
            <p className="text-sm text-gray-600">AI đang trích xuất thông tin...</p>
            <div className="mt-6 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div className="h-full bg-[#A8E6CF] rounded-full animate-pulse" style={{ width: '70%' }}></div>
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E8F8F0] rounded-full mb-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <p className="text-gray-600">Đã nhận diện {scannedItems.length} món</p>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {scannedItems.map((item, index) => (
                <Card key={index} className="bg-white border-gray-200 p-3 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{item.emoji}</div>
                    <div className="flex-1">
                      <h4 className="text-gray-800">{item.name}</h4>
                      <div className="text-xs text-gray-600">
                        {item.quantity} · HSD: {item.expiry}
                      </div>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => setStep('upload')}
              >
                Quét lại
              </Button>
              <Button
                onClick={onClose}
                className="bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a]"
              >
                Lưu vào tủ
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

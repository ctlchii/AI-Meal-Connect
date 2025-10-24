import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Mic, Send, X, Minus, Maximize2, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isVoice?: boolean;
}

export function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Bạn có thể hỏi tôi về thực phẩm trong tủ, gợi ý món ăn, hoặc yêu cầu thêm vào danh sách mua sắm nhé!',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom when new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Update unread count when new AI message comes while chat is closed
  useEffect(() => {
    if (!isOpen && messages.length > 1 && messages[messages.length - 1].type === 'assistant') {
      setUnreadCount(prev => prev + 1);
    }
  }, [messages, isOpen]);

  // Reset unread when opening chat and focus input
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setUnreadCount(0);
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
    }
  }, [isOpen, isMinimized]);

  // Simulate voice recording
  const handleVoiceRecord = () => {
    setIsRecording(true);
    
    setTimeout(() => {
      setIsRecording(false);
      const voiceTexts = [
        'Trong tủ còn trứng không?',
        'Nấu gì hôm nay?',
        'Món nào sắp hết hạn?',
      ];
      const randomText = voiceTexts[Math.floor(Math.random() * voiceTexts.length)];
      handleSendMessage(randomText, true);
    }, 1500);
  };

  // AI Response Logic - Enhanced
  const getAIResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes('chào') || lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      return '👋 Chào bạn! Tôi là trợ lý AI của AI Meal Connect. Tôi có thể giúp bạn kiểm tra thực phẩm, gợi ý món ăn và quản lý mua sắm nhé!';
    }
    
    if (lowerMsg.includes('cảm ơn')) {
      return '🤗 Không có gì! Rất vui được giúp đỡ bạn. Nếu cần gì thêm cứ hỏi tôi nhé!';
    }
    
    if (lowerMsg.includes('còn') && lowerMsg.includes('trứng')) {
      return '🥚 Có bạn ơi! Trong tủ đang có 8 quả trứng gà tươi, hạn sử dụng đến 28/10/2025. Còn tươi lắm!\n\n💡 Gợi ý: Bạn có thể làm trứng ốp la, trứng luộc, hoặc làm bánh flan nhé!';
    }
    
    if (lowerMsg.includes('sữa')) {
      return '🥛 Có 2 hộp sữa tươi Vinamilk trong tủ, HSD: 26/10/2025 (còn 2 ngày).\n\n⚠️ Nên uống sớm hoặc làm sữa chua, bánh flan nhé!';
    }
    
    if (lowerMsg.includes('rau')) {
      return '🥬 Trong tủ đang có:\n\n• Rau muống - 300g (HSD: 25/10)\n• Cải xanh - 200g (HSD: 26/10)\n• Cà rốt - 5 củ\n• Hành tây - 3 củ\n\nĐủ để nấu nhiều món ngon lắm đó!';
    }
    
    if (lowerMsg.includes('thịt')) {
      return '🍗 Thịt gà 500g còn tươi, HSD: 26/10/2025\n🍖 Thịt heo 300g, HSD: 27/10/2025\n\n👨‍🍳 Gợi ý: Gà xào rau củ, gà kho gừng, hoặc nấu cháo gà đều ngon!';
    }
    
    if (lowerMsg.includes('nấu gì') || (lowerMsg.includes('nấu') && lowerMsg.includes('hôm nay'))) {
      return '👨‍🍳 Dựa vào thực phẩm trong tủ, tôi gợi ý cho bạn:\n\n🍲 Canh gà nấu rau củ (30 phút)\n🍳 Trứng chiên cà chua (10 phút)\n🥘 Gà xào rau củ (25 phút)\n🍜 Phở gà (45 phút)\n🥗 Salad trộn trứng luộc (15 phút)\n\nBạn thích món nào nhất?';
    }
    
    if (lowerMsg.includes('nhắc') || lowerMsg.includes('mua') || lowerMsg.includes('thêm vào')) {
      return '✅ Đã thêm vào danh sách mua sắm!\n\n🛒 Tôi sẽ nhắc bạn khi đi siêu thị. Bạn cần thêm gì nữa không?';
    }
    
    if (lowerMsg.includes('hết hạn') || lowerMsg.includes('sắp hết')) {
      return '⚠️ Hiện có 3 món sắp hết hạn:\n\n🥬 Rau muống - HSD: 25/10/2025 (1 ngày nữa)\n🥛 Sữa tươi - HSD: 26/10/2025 (2 ngày nữa)\n🍅 Cà chua - HSD: 27/10/2025 (3 ngày nữa)\n\n💡 Tôi gợi ý:\n• Nấu canh rau muống hôm nay\n• Làm sữa chua từ sữa tươi\n• Cà chua xào trứng cho bữa tối!';
    }
    
    if (lowerMsg.includes('dinh dưỡng') || lowerMsg.includes('calo')) {
      return '📊 Phân tích dinh dưỡng hôm nay:\n\n🔥 Calo: 1,450 / 2,000 kcal\n💪 Protein: 65g / 80g\n🍞 Carbs: 180g / 250g\n🥑 Chất béo: 45g / 60g\n\n✅ Bạn đang ăn đủ dinh dưỡng! Nên bổ sung thêm rau xanh nhé!';
    }
    
    if (lowerMsg.includes('tiết kiệm') || lowerMsg.includes('bảo quản')) {
      return '💚 Mẹo tiết kiệm thực phẩm:\n\n✅ Bảo quản rau trong túi zip có lỗ thông khí\n✅ Trứng để ngăn mát, không đông lạnh\n✅ Thịt chưa dùng nên đông lạnh ngay\n✅ Sữa mở rồi dùng trong 3-5 ngày\n\n🌱 Cùng giảm lãng phí thực phẩm nhé!';
    }
    
    if (lowerMsg.includes('giúp') || lowerMsg.includes('help')) {
      return '🤖 Tôi có thể giúp bạn:\n\n✅ Kiểm tra thực phẩm trong tủ lạnh\n✅ Gợi ý món ăn phù hợp\n✅ Cung cấp công thức nấu ăn\n✅ Thêm vào danh sách mua sắm\n✅ Cảnh báo thực phẩm sắp hết hạn\n✅ Tư vấn dinh dưỡng\n✅ Mẹo tiết kiệm thực phẩm\n\nBạn cần tôi làm gì nhỉ?';
    }
    
    return '🤖 Hmm... Tôi chưa hiểu lắm.\n\nBạn có thể hỏi tôi:\n💡 "Còn trứng không?"\n💡 "Nấu gì hôm nay?"\n💡 "Món nào sắp hết hạn?"\n💡 "Thêm gạo vào giỏ"\n\nHoặc thử các gợi ý phía dưới nhé! 😊';
  };

  const handleSendMessage = (text?: string, isVoice: boolean = false) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date(),
      isVoice,
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getAIResponse(messageText),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const quickActions = [
    { 
      icon: '🥚', 
      label: 'Còn trứng không?', 
      query: 'Trong tủ còn trứng không?', 
      bgColor: 'bg-gradient-to-r from-[#FFE8C5] to-[#ffd9a8]',
      textColor: 'text-gray-800'
    },
    { 
      icon: '🍳', 
      label: 'Nấu gì hôm nay?', 
      query: 'Nấu gì hôm nay?', 
      bgColor: 'bg-gradient-to-r from-[#A8E6CF] to-[#8dd9b8]',
      textColor: 'text-gray-800'
    },
    { 
      icon: '⚠️', 
      label: 'Sắp hết hạn', 
      query: 'Món nào sắp hết hạn?', 
      bgColor: 'bg-gradient-to-r from-[#FFB5B5] to-[#ffa0a0]',
      textColor: 'text-gray-800'
    },
    { 
      icon: '🛒', 
      label: 'Thêm vào giỏ', 
      query: 'Thêm vào giỏ hàng', 
      bgColor: 'bg-gradient-to-r from-[#B5D8FF] to-[#a0ccff]',
      textColor: 'text-gray-800'
    },
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-[#A8E6CF] to-[#7dd4b0] 
          shadow-2xl hover:shadow-3xl flex items-center justify-center z-50
          transition-all duration-300 hover:scale-110 active:scale-95
          border-4 border-white"
      >
        <span className="text-3xl">🤖</span>
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br from-red-400 to-red-500 
            flex items-center justify-center shadow-lg animate-bounce border-2 border-white">
            <span className="text-white text-xs">{unreadCount}</span>
          </div>
        )}
        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-green-500 border-3 border-white shadow-md"></div>
      </button>
    );
  }

  return (
    <div className={`fixed ${isMinimized ? 'bottom-6 right-6' : 'bottom-6 right-6'} z-50 
      transition-all duration-300 ease-in-out`}>
      {/* Minimized State */}
      {isMinimized ? (
        <button
          onClick={() => setIsMinimized(false)}
          className="w-80 h-16 rounded-3xl bg-white shadow-2xl border-2 border-gray-200
            flex items-center justify-between px-5 hover:shadow-3xl transition-all hover:scale-105"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#A8E6CF] to-[#7dd4b0] 
              flex items-center justify-center border-2 border-white shadow-md">
              <span className="text-2xl">🤖</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-sm text-gray-900">Trợ lý AI</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#A8E6CF]" />
                <span className="text-xs text-gray-500">Sẵn sàng hỗ trợ</span>
              </div>
            </div>
          </div>
          <Maximize2 className="h-5 w-5 text-gray-400" />
        </button>
      ) : (
        /* Full Chat Widget */
        <div className="w-[420px] h-[640px] rounded-3xl bg-gradient-to-br from-[#FFE8C5] via-white to-[#E8F8F0] 
          shadow-2xl border-2 border-white/50 flex flex-col backdrop-blur-xl">
          {/* Header */}
          <div className="bg-white/80 backdrop-blur-lg px-5 py-4 flex items-center justify-between border-b border-gray-200/50 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#A8E6CF] to-[#7dd4b0] 
                flex items-center justify-center border-3 border-white shadow-lg relative">
                <span className="text-2xl">🤖</span>
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
              </div>
              <div>
                <h3 className="text-gray-900">Trợ lý AI</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Sparkles className="h-3 w-3 text-[#A8E6CF]" />
                  <span className="text-xs text-gray-500">Sẵn sàng hỗ trợ</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMinimized(true)}
                className="w-9 h-9 rounded-2xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center
                  transition-all duration-200"
              >
                <Minus className="h-4 w-4 text-gray-600" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-2xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center
                  transition-all duration-200"
              >
                <X className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Messages - Fixed max height */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full p-5" ref={scrollRef}>
            <div className="space-y-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start`}
                >
                  {/* Avatar */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-md border-2 border-white ${
                    msg.type === 'assistant' 
                      ? 'bg-gradient-to-br from-[#A8E6CF] to-[#7dd4b0]' 
                      : 'bg-gradient-to-br from-[#FFE8C5] to-[#FFD97D]'
                  }`}>
                    <span className="text-xl">{msg.type === 'assistant' ? '🤖' : '👤'}</span>
                  </div>

                  {/* Message Bubble */}
                  <div className={`flex-1 max-w-[80%] flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                    {msg.isVoice && (
                      <div className="flex items-center gap-1 mb-1 px-1">
                        <Mic className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-400">Tin nhắn thoại</span>
                      </div>
                    )}
                    <div className={`rounded-3xl px-5 py-3.5 shadow-sm border ${
                      msg.type === 'assistant'
                        ? 'bg-white border-gray-200/50 text-gray-800'
                        : 'bg-gradient-to-br from-[#FFE8C5] to-[#FFD97D] border-[#FFD97D]/30 text-gray-900'
                    }`}>
                      <p className="whitespace-pre-line leading-relaxed">{msg.content}</p>
                    </div>
                    <span className="text-xs text-gray-400 mt-1.5 px-2">
                      {msg.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {(isRecording || isTyping) && (
                <div className="flex gap-3 items-start">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A8E6CF] to-[#7dd4b0] 
                    flex items-center justify-center shadow-md border-2 border-white">
                    <span className="text-xl">🤖</span>
                  </div>
                  <div className="bg-white border border-gray-200/50 rounded-3xl px-5 py-3.5 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 bg-[#A8E6CF] rounded-full animate-bounce"></div>
                        <div className="w-2.5 h-2.5 bg-[#A8E6CF] rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                        <div className="w-2.5 h-2.5 bg-[#A8E6CF] rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                      </div>
                      <span className="text-xs text-gray-600">
                        {isRecording ? 'Đang nghe...' : 'Đang trả lời...'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            </ScrollArea>
          </div>

          {/* Quick Actions - Styled like image */}
          <div className="px-5 py-3 bg-gradient-to-r from-white/60 to-white/40 backdrop-blur-sm border-t border-gray-200/50 flex-shrink-0">
            <div className="grid grid-cols-2 gap-2.5">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(action.query)}
                  className={`px-4 py-3 rounded-3xl ${action.bgColor} ${action.textColor}
                    shadow-sm hover:shadow-md transition-all duration-200 
                    hover:scale-105 active:scale-95
                    flex items-center justify-center gap-2 border border-white/50`}
                >
                  <span className="text-xl">{action.icon}</span>
                  <span className="text-sm whitespace-nowrap">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-5 bg-white/90 backdrop-blur-lg border-t border-gray-200/50 flex-shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={handleVoiceRecord}
                disabled={isRecording}
                className={`h-12 w-12 rounded-full flex-shrink-0 flex items-center justify-center
                  shadow-md transition-all duration-200 border-2 border-white ${
                  isRecording 
                    ? 'bg-gradient-to-br from-red-400 to-red-500 animate-pulse' 
                    : 'bg-gradient-to-br from-[#A8E6CF] to-[#7dd4b0] hover:shadow-lg active:scale-95'
                }`}
              >
                <Mic className="h-5 w-5 text-white" />
              </button>

              <div className="flex-1 relative">
                <Input
                  ref={inputRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="💬 Hỏi AI ngay..."
                  className="h-12 pr-14 rounded-3xl border-2 border-[#A8E6CF]/50 focus:border-[#A8E6CF] 
                    bg-white shadow-md placeholder:text-gray-400 focus:shadow-lg transition-all"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputText.trim()}
                  className={`absolute right-1.5 top-1.5 h-9 w-9 rounded-full 
                    flex items-center justify-center transition-all duration-200 shadow-sm
                    ${inputText.trim() 
                      ? 'bg-gradient-to-br from-[#FFD97D] to-[#FFE8C5] hover:shadow-md active:scale-95' 
                      : 'bg-gray-100'
                    }`}
                >
                  <Send className={`h-4 w-4 ${inputText.trim() ? 'text-gray-800' : 'text-gray-400'}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

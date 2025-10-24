import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Mic, Send, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isVoice?: boolean;
}

export function VoiceChatAssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Xin chào! Tôi là trợ lý AI của bạn 🤖\n\nBạn có thể hỏi tôi về thực phẩm trong tủ, gợi ý món ăn, hoặc yêu cầu thêm vào danh sách mua sắm nhé!',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom when new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Auto focus input when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Simulate voice recording
  const handleVoiceRecord = () => {
    setIsRecording(true);
    
    setTimeout(() => {
      setIsRecording(false);
      const voiceTexts = [
        'Trong tủ còn trứng không?',
        'Nhắc tôi mua nước rửa chén vào cuối tuần',
        'Tôi có rau, trứng, cà rốt - nấu gì được?',
        'Thịt gà trong tủ còn tươi không?',
        'Món nào sắp hết hạn?',
      ];
      const randomText = voiceTexts[Math.floor(Math.random() * voiceTexts.length)];
      handleSendMessage(randomText, true);
    }, 2000);
  };

  // AI Response Logic - Enhanced with more smart responses
  const getAIResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();
    
    // Greetings
    if (lowerMsg.includes('chào') || lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      return '👋 Xin chào! Tôi rất vui được hỗ trợ bạn hôm nay!\n\nBạn muốn tôi giúp gì về thực phẩm hay món ăn nào không?';
    }
    
    if (lowerMsg.includes('cảm ơn') || lowerMsg.includes('thanks')) {
      return '🤗 Không có gì! Rất vui được giúp bạn.\n\nNếu cần gì thêm cứ hỏi tôi nhé!';
    }
    
    // Inventory - Eggs
    if (lowerMsg.includes('còn') && (lowerMsg.includes('trứng') || lowerMsg.includes('trung'))) {
      return '🥚 Có bạn ơi! Trong tủ đang có 8 quả trứng gà, hạn sử dụng đến 28/10/2025. Còn tươi lắm nha!\n\n💡 Gợi ý: Bạn có thể làm trứng ốp la, trứng luộc, hoặc làm bánh flan nhé!';
    }
    
    // Inventory - Milk
    if (lowerMsg.includes('sữa') && (lowerMsg.includes('còn') || lowerMsg.includes('có'))) {
      return '🥛 Có 2 hộp sữa tươi Vinamilk trong tủ, HSD: 26/10/2025 (2 ngày nữa).\n\n⚠️ Nên uống sớm hoặc làm sữa chua, bánh flan nhé!';
    }
    
    // Inventory - Vegetables
    if (lowerMsg.includes('rau') && (lowerMsg.includes('còn') || lowerMsg.includes('có'))) {
      return '🥬 Trong tủ đang có:\n\n• Rau muống - 300g (HSD: 25/10)\n• Cải xanh - 200g (HSD: 26/10)\n• Cà rốt - 5 củ\n• Hành tây - 3 củ\n\nĐủ để nấu nhiều món lắm đó!';
    }
    
    // Inventory - Meat
    if (lowerMsg.includes('thịt')) {
      if (lowerMsg.includes('tươi')) {
        return '🍗 Thịt gà trong tủ vẫn còn tươi! Mua hôm qua, hạn dùng đến 26/10/2025. Nên dùng trong 2 ngày nữa nhé!\n\n👨‍🍳 Gợi ý: Gà xào rau củ, gà kho gừng, hoặc nấu cháo gà!';
      }
      return '🍖 Trong tủ có:\n\n• Thịt gà - 500g (HSD: 26/10)\n• Thịt heo - 300g (HSD: 27/10)\n\nBạn muốn nấu món gì nhỉ?';
    }
    
    // Recipe - What to cook with ingredients
    if (lowerMsg.includes('nấu gì') || (lowerMsg.includes('nấu') && lowerMsg.includes('được'))) {
      if (lowerMsg.includes('rau') && lowerMsg.includes('trứng')) {
        return '👨‍🍳 Với rau, trứng và cà rốt, bạn có thể nấu:\n\n🥘 Canh rau củ trứng (20 phút)\n🍳 Trứng chiên rau củ (10 phút)\n🥗 Salad trộn trứng luộc (15 phút)\n🍜 Súp rau cà rốt (25 phút)\n🥟 Bánh trứng rau củ (30 phút)\n\nBạn muốn xem công thức món nào không?';
      }
      return '👨‍🍳 Dựa vào thực phẩm trong tủ, tôi gợi ý:\n\n🍲 Canh gà nấu rau (30 phút)\n🍜 Phở gà (45 phút)\n🥘 Gà xào rau củ (25 phút)\n🍳 Trứng chiên cà chua (10 phút)\n\nMón nào bạn thích?';
    }
    
    // Recipe details
    if (lowerMsg.includes('công thức') || lowerMsg.includes('cách làm') || lowerMsg.includes('nấu như thế nào')) {
      return '📝 Công thức món Canh rau củ trứng:\n\n🥄 Nguyên liệu:\n• Trứng: 2 quả\n• Rau cải: 200g\n• Cà rốt: 1 củ\n• Hành: 2 củ\n\n👨‍🍳 Cách làm:\n1. Đun sôi nước\n2. Cho hành + cà rốt vào\n3. Đập trứng vào\n4. Thêm rau cải\n5. Nêm nếm vừa ăn\n\n⏱️ Thời gian: 20 phút';
    }
    
    // Shopping - Add to cart
    if (lowerMsg.includes('nhắc') || lowerMsg.includes('thêm vào') || lowerMsg.includes('mua')) {
      const items = [];
      if (lowerMsg.includes('nước rửa chén')) items.push('Nước rửa chén');
      if (lowerMsg.includes('gạo')) items.push('Gạo');
      if (lowerMsg.includes('dầu ăn')) items.push('Dầu ăn');
      
      if (items.length > 0) {
        return `✅ Đã thêm "${items.join(', ')}" vào danh sách mua sắm!\n\n🛒 Tôi sẽ nhắc bạn khi đi siêu thị nhé!`;
      }
      return '✅ Đã thêm vào danh sách mua sắm!\n\n🛒 Tôi sẽ nhắc bạn khi cần thiết!';
    }
    
    // Expiring items
    if (lowerMsg.includes('sắp hết hạn') || lowerMsg.includes('gần hết hạn') || lowerMsg.includes('hết hạn')) {
      return '⚠️ Hiện có 3 món sắp hết hạn:\n\n🥬 Rau muống - HSD: 25/10/2025 (1 ngày nữa)\n🥛 Sữa tươi - HSD: 26/10/2025 (2 ngày nữa)\n🍅 Cà chua - HSD: 27/10/2025 (3 ngày nữa)\n\n💡 Tôi gợi ý:\n• Nấu canh rau muống hôm nay\n• Làm sữa chua từ sữa tươi\n• Cà chua xào trứng cho bữa tối!';
    }
    
    // Nutrition
    if (lowerMsg.includes('dinh dưỡng') || lowerMsg.includes('calo') || lowerMsg.includes('protein')) {
      return '📊 Phân tích dinh dưỡng hôm nay:\n\n🔥 Calo: 1,450 / 2,000 kcal\n💪 Protein: 65g / 80g\n🍞 Carbs: 180g / 250g\n🥑 Chất béo: 45g / 60g\n\n✅ Bạn đang ăn đủ dinh dưỡng! Nên bổ sung thêm rau xanh nhé!';
    }
    
    // Save food tips
    if (lowerMsg.includes('tiết kiệm') || lowerMsg.includes('lãng phí') || lowerMsg.includes('bảo quản')) {
      return '💚 Mẹo tiết kiệm thực phẩm:\n\n✅ Bảo quản rau trong túi zip\n✅ Trứng để ngăn mát, không đông lạnh\n✅ Thịt chưa dùng nên đông lạnh\n✅ Sữa mở rồi dùng trong 3-5 ngày\n\n🌱 Cùng giảm lãng phí nhé!';
    }
    
    // Help
    if (lowerMsg.includes('giúp') || lowerMsg.includes('help') || lowerMsg.includes('làm được gì')) {
      return '🤖 Tôi có thể giúp bạn:\n\n✅ Kiểm tra thực phẩm trong tủ\n✅ Gợi ý món ăn phù hợp\n✅ Cung cấp công thức nấu ăn\n✅ Thêm vào danh sách mua sắm\n✅ Cảnh báo thực phẩm hết hạn\n✅ Tư vấn dinh dưỡng\n✅ Mẹo tiết kiệm thực phẩm\n\nBạn cần tôi làm gì nhỉ?';
    }
    
    // Default friendly response
    return '🤖 Hmm... Tôi chưa hiểu lắm.\n\nBạn có thể hỏi tôi về:\n\n💡 "Còn trứng không?"\n💡 "Nấu gì hôm nay?"\n💡 "Món nào sắp hết hạn?"\n💡 "Thêm gạo vào giỏ"\n💡 "Tư vấn dinh dưỡng"\n\nHoặc thử các nút gợi ý phía dưới nhé! 😊';
  };

  const handleSendMessage = (text?: string, isVoice: boolean = false) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date(),
      isVoice,
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Show typing indicator
    setIsTyping(true);

    // Simulate AI thinking then response
    setTimeout(() => {
      setIsTyping(false);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getAIResponse(messageText),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1200);
  };

  const quickActions = [
    { icon: '🥚', label: 'Còn trứng không?', query: 'Trong tủ còn trứng không?', color: 'from-[#FFE8C5] to-[#FFD97D]' },
    { icon: '👨‍🍳', label: 'Nấu gì hôm nay?', query: 'Tôi có rau, trứng, cà rốt - nấu gì được?', color: 'from-[#A8E6CF] to-[#8fd9b8]' },
    { icon: '⚠️', label: 'Sắp hết hạn', query: 'Có món nào sắp hết hạn không?', color: 'from-red-100 to-red-200' },
    { icon: '🛒', label: 'Thêm vào giỏ', query: 'Nhắc tôi mua nước rửa chén', color: 'from-blue-100 to-blue-200' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFE8C5] via-white to-[#A8E6CF]/30">
      {/* Header - Simplified */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-5 py-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-[#A8E6CF] to-[#8fd9b8] flex items-center justify-center shadow-lg">
              <span className="text-3xl">🤖</span>
            </div>
            <div className="flex flex-col items-center">
              <h1 className="text-gray-900">Trợ lý AI</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Sparkles className="h-3.5 w-3.5 text-[#A8E6CF]" />
                <span className="text-xs text-gray-600">Sẵn sàng hỗ trợ</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages - Full Height */}
      <ScrollArea className="h-[calc(100vh-280px)]" ref={scrollRef}>
        <div className="max-w-3xl mx-auto px-5 py-8 space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end`}
            >
              {/* Avatar */}
              <div className={`w-12 h-12 rounded-3xl flex items-center justify-center flex-shrink-0 shadow-md ${
                msg.type === 'assistant' 
                  ? 'bg-gradient-to-br from-[#A8E6CF] to-[#8fd9b8]' 
                  : 'bg-gradient-to-br from-[#FFE8C5] to-[#FFD97D]'
              }`}>
                <span className="text-2xl">{msg.type === 'assistant' ? '🤖' : '👤'}</span>
              </div>

              {/* Message Bubble */}
              <div className={`flex-1 max-w-[80%] flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                {msg.isVoice && (
                  <div className="flex items-center gap-1.5 mb-1.5 px-1">
                    <Mic className="h-3.5 w-3.5 text-gray-500" />
                    <span className="text-xs text-gray-500">Tin nhắn thoại</span>
                  </div>
                )}
                <div className={`rounded-3xl px-5 py-4 shadow-sm ${
                  msg.type === 'assistant'
                    ? 'bg-white border border-gray-200/50'
                    : 'bg-gradient-to-br from-[#FFE8C5] to-[#FFD97D] text-gray-900'
                }`}>
                  <p className="leading-relaxed whitespace-pre-line">{msg.content}</p>
                </div>
                <span className="text-xs text-gray-400 mt-1.5 px-2">
                  {msg.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {(isRecording || isTyping) && (
            <div className="flex gap-3 items-end">
              <div className="w-12 h-12 rounded-3xl bg-gradient-to-br from-[#A8E6CF] to-[#8fd9b8] flex items-center justify-center shadow-md">
                <span className="text-2xl">🤖</span>
              </div>
              <div className="flex-1">
                <div className="bg-white border border-gray-200/50 rounded-3xl px-5 py-4 w-fit shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 bg-[#A8E6CF] rounded-full animate-pulse"></div>
                      <div className="w-2.5 h-2.5 bg-[#A8E6CF] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2.5 h-2.5 bg-[#A8E6CF] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                    <span className="text-sm text-gray-600">
                      {isRecording ? 'Đang nghe...' : 'Đang trả lời...'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Quick Actions - Modern Cards */}
      <div className="max-w-3xl mx-auto px-5 py-3 bg-gradient-to-r from-white/50 to-white/30 backdrop-blur-sm">
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(action.query)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-2xl bg-gradient-to-r ${action.color} 
                shadow-sm hover:shadow-md transition-all duration-200 
                border border-gray-200/30 hover:scale-105 active:scale-95`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{action.icon}</span>
                <span className="text-sm whitespace-nowrap text-gray-800">{action.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Input Area - Large & Easy to Touch */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-200/50 shadow-2xl pb-safe">
        <div className="max-w-3xl mx-auto px-5 py-4">
          <div className="flex items-center gap-3">
            {/* Voice Button - Large */}
            <button
              onClick={handleVoiceRecord}
              disabled={isRecording}
              className={`h-14 w-14 rounded-3xl flex-shrink-0 flex items-center justify-center shadow-lg
                transition-all duration-200 active:scale-95 ${
                isRecording 
                  ? 'bg-gradient-to-br from-red-400 to-red-500 animate-pulse' 
                  : 'bg-gradient-to-br from-[#A8E6CF] to-[#8fd9b8] hover:shadow-xl'
              }`}
            >
              <Mic className="h-6 w-6 text-white" />
            </button>

            {/* Text Input - Large & Rounded */}
            <div className="flex-1 relative">
              <Input
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="💬 Hỏi AI về món ăn, thực phẩm..."
                className="h-14 pr-16 rounded-3xl border-2 border-[#A8E6CF]/50 focus:border-[#A8E6CF] 
                  bg-white shadow-md text-base placeholder:text-gray-400 focus:shadow-lg transition-all"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim()}
                className={`absolute right-1.5 top-1.5 h-11 w-11 rounded-3xl 
                  flex items-center justify-center transition-all duration-200
                  ${inputText.trim() 
                    ? 'bg-gradient-to-br from-[#FFD97D] to-[#FFE8C5] hover:shadow-md active:scale-95 shadow-sm' 
                    : 'bg-gray-100'
                  }`}
              >
                <Send className={`h-5 w-5 ${inputText.trim() ? 'text-gray-800' : 'text-gray-400'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

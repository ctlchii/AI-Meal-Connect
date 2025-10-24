import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';
import { Users, UserPlus, Crown, MessageCircle, Activity, Share2, Copy, Check, Bell } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  role: 'owner' | 'member' | 'child';
  avatar: string;
  color: string;
  lastActive: string;
  isOnline: boolean;
}

interface Activity {
  id: string;
  memberId: string;
  memberName: string;
  action: string;
  item: string;
  timestamp: Date;
  icon: string;
}

interface ChatMessage {
  id: string;
  memberId: string;
  memberName: string;
  content: string;
  timestamp: Date;
}

export function HouseholdScreen() {
  const [showAddMember, setShowAddMember] = useState(false);
  const [showInviteCode, setShowInviteCode] = useState(false);
  const [inviteCodeCopied, setInviteCodeCopied] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [chatInput, setChatInput] = useState('');

  const [members, setMembers] = useState<Member[]>([
    {
      id: '1',
      name: 'Mẹ',
      role: 'owner',
      avatar: '👩',
      color: 'from-pink-500 to-rose-500',
      lastActive: 'Đang hoạt động',
      isOnline: true,
    },
    {
      id: '2',
      name: 'Bố',
      role: 'member',
      avatar: '👨',
      color: 'from-blue-500 to-cyan-500',
      lastActive: '5 phút trước',
      isOnline: true,
    },
    {
      id: '3',
      name: 'Con gái',
      role: 'child',
      avatar: '👧',
      color: 'from-purple-500 to-pink-500',
      lastActive: '1 giờ trước',
      isOnline: false,
    },
  ]);

  const [activities] = useState<Activity[]>([
    {
      id: '1',
      memberId: '1',
      memberName: 'Mẹ',
      action: 'đã thêm',
      item: '🥬 Rau muống (500g)',
      timestamp: new Date(Date.now() - 5 * 60000),
      icon: '➕',
    },
    {
      id: '2',
      memberId: '2',
      memberName: 'Bố',
      action: 'đã sử dụng',
      item: '🥚 Trứng (3 quả)',
      timestamp: new Date(Date.now() - 15 * 60000),
      icon: '✅',
    },
    {
      id: '3',
      memberId: '3',
      memberName: 'Con gái',
      action: 'đã thêm vào giỏ',
      item: '🥛 Sữa tươi',
      timestamp: new Date(Date.now() - 60 * 60000),
      icon: '🛒',
    },
    {
      id: '4',
      memberId: '1',
      memberName: 'Mẹ',
      action: 'đã xóa',
      item: '🍅 Cà chua (đã hỏng)',
      timestamp: new Date(Date.now() - 120 * 60000),
      icon: '🗑️',
    },
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      memberId: '3',
      memberName: 'Con gái',
      content: 'Mẹ ơi, sữa gần hết nhé. Con đã thêm vào danh sách mua rồi! 🥛',
      timestamp: new Date(Date.now() - 60 * 60000),
    },
    {
      id: '2',
      memberId: '1',
      memberName: 'Mẹ',
      content: 'Ừ con, mẹ biết rồi. Chiều nay mẹ sẽ mua về nhà! ❤️',
      timestamp: new Date(Date.now() - 30 * 60000),
    },
  ]);

  const inviteCode = 'AIMEALS2025';

  const handleCopyInviteCode = () => {
    navigator.clipboard.writeText(inviteCode);
    setInviteCodeCopied(true);
    setTimeout(() => setInviteCodeCopied(false), 2000);
  };

  const handleAddMember = () => {
    if (!newMemberName.trim()) return;
    
    const newMember: Member = {
      id: Date.now().toString(),
      name: newMemberName,
      role: 'member',
      avatar: '👤',
      color: 'from-green-500 to-emerald-500',
      lastActive: 'Mới tham gia',
      isOnline: true,
    };
    
    setMembers([...members, newMember]);
    setNewMemberName('');
    setShowAddMember(false);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      memberId: '1',
      memberName: 'Mẹ',
      content: chatInput,
      timestamp: new Date(),
    };

    setChatMessages([...chatMessages, newMessage]);
    setChatInput('');
  };

  const getRoleBadge = (role: Member['role']) => {
    switch (role) {
      case 'owner':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200"><Crown className="h-3 w-3 mr-1" />Chủ hộ</Badge>;
      case 'member':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Thành viên</Badge>;
      case 'child':
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Trẻ nhỏ</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-white pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl shadow-lg">
                🏠
              </div>
              <div>
                <h1 className="font-semibold text-gray-900">Gia đình tôi</h1>
                <p className="text-xs text-gray-600">{members.length} thành viên</p>
              </div>
            </div>
            <Button
              size="sm"
              onClick={() => setShowInviteCode(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl"
            >
              <Share2 className="h-4 w-4 mr-1.5" />
              Mời
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <Tabs defaultValue="members" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white rounded-2xl p-1 shadow-sm">
            <TabsTrigger value="members" className="rounded-xl">
              <Users className="h-4 w-4 mr-1.5" />
              Thành viên
            </TabsTrigger>
            <TabsTrigger value="activity" className="rounded-xl">
              <Activity className="h-4 w-4 mr-1.5" />
              Hoạt động
            </TabsTrigger>
            <TabsTrigger value="chat" className="rounded-xl">
              <MessageCircle className="h-4 w-4 mr-1.5" />
              Chat
            </TabsTrigger>
          </TabsList>

          {/* Members Tab */}
          <TabsContent value="members" className="mt-4 space-y-3">
            {members.map((member) => (
              <Card key={member.id} className="p-4 rounded-2xl border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-2xl shadow-md relative`}>
                    {member.avatar}
                    {member.isOnline && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{member.name}</h3>
                      {getRoleBadge(member.role)}
                    </div>
                    <p className="text-xs text-gray-600">{member.lastActive}</p>
                  </div>
                  {member.role === 'owner' && (
                    <Crown className="h-5 w-5 text-yellow-500" />
                  )}
                </div>
              </Card>
            ))}

            <Button
              onClick={() => setShowAddMember(true)}
              variant="outline"
              className="w-full h-14 rounded-2xl border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50"
            >
              <UserPlus className="h-5 w-5 mr-2" />
              Thêm thành viên mới
            </Button>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="mt-4 space-y-3">
            {activities.map((activity) => {
              const member = members.find(m => m.id === activity.memberId);
              return (
                <Card key={activity.id} className="p-4 rounded-2xl border-gray-200 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${member?.color || 'from-gray-400 to-gray-500'} flex items-center justify-center text-xl flex-shrink-0`}>
                      {member?.avatar || '👤'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">
                        <span className="font-semibold">{activity.memberName}</span>
                        {' '}{activity.action}{' '}
                        <span className="font-medium">{activity.item}</span>
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {activity.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <span className="text-xl flex-shrink-0">{activity.icon}</span>
                  </div>
                </Card>
              );
            })}
          </TabsContent>

          {/* Chat Tab */}
          <TabsContent value="chat" className="mt-4">
            <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((msg) => {
                  const member = members.find(m => m.id === msg.memberId);
                  const isMe = msg.memberId === '1'; // Current user is Mẹ
                  
                  return (
                    <div key={msg.id} className={`flex gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${member?.color || 'from-gray-400 to-gray-500'} flex items-center justify-center text-sm flex-shrink-0`}>
                        {member?.avatar || '👤'}
                      </div>
                      <div className={`flex-1 max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                        <p className="text-xs text-gray-600 mb-1 px-1">{msg.memberName}</p>
                        <div className={`rounded-2xl px-4 py-2.5 ${
                          isMe 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          <p className="text-sm leading-relaxed">{msg.content}</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1 px-1">
                          {msg.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input */}
              <div className="border-t p-3 bg-gray-50">
                <div className="flex gap-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendChat()}
                    placeholder="Nhập tin nhắn..."
                    className="flex-1 rounded-xl"
                  />
                  <Button
                    onClick={handleSendChat}
                    disabled={!chatInput.trim()}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-xl"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Add Member Dialog */}
      <Dialog open={showAddMember} onOpenChange={setShowAddMember}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle>Thêm thành viên mới</DialogTitle>
            <DialogDescription>
              Nhập tên của thành viên mới trong gia đình
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <Input
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              placeholder="VD: Con trai, Chị gái..."
              className="h-12 rounded-xl"
            />
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => setShowAddMember(false)} className="rounded-xl">
                Hủy
              </Button>
              <Button
                onClick={handleAddMember}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-xl"
              >
                Thêm
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Invite Code Dialog */}
      <Dialog open={showInviteCode} onOpenChange={setShowInviteCode}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle>Mời thành viên mới</DialogTitle>
            <DialogDescription>
              Chia sẻ mã mời này để thêm người thân vào gia đình
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6 text-center">
              <p className="text-xs text-gray-600 mb-2">Mã mời gia đình</p>
              <p className="text-3xl font-mono tracking-wider mb-4">{inviteCode}</p>
              <Button
                onClick={handleCopyInviteCode}
                variant="outline"
                className="w-full rounded-xl"
              >
                {inviteCodeCopied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Đã sao chép!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Sao chép mã
                  </>
                )}
              </Button>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
              <p className="text-xs text-blue-900">
                💡 <strong>Hướng dẫn:</strong> Người nhận cần vào ứng dụng, chọn "Tham gia gia đình" và nhập mã này.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

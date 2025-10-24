import { useState } from 'react';
import { Users, Plus, Heart, Ban, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';

interface FamilyMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
  age: number;
  allergies: string[];
  favorites: string[];
  dislikes: string[];
  dietType: string;
}

export default function FamilyConnectScreen() {
  const [members] = useState<FamilyMember[]>([
    {
      id: '1',
      name: 'Mẹ',
      avatar: '👩',
      role: 'Người lớn',
      age: 45,
      allergies: [],
      favorites: ['Cá', 'Rau xanh', 'Trái cây'],
      dislikes: ['Đồ cay'],
      dietType: 'Healthy',
    },
    {
      id: '2',
      name: 'Bố',
      avatar: '👨',
      role: 'Người lớn',
      age: 48,
      allergies: [],
      favorites: ['Thịt bò', 'Hải sản'],
      dislikes: ['Đồ chay'],
      dietType: 'Protein cao',
    },
    {
      id: '3',
      name: 'Bé An',
      avatar: '👧',
      role: 'Trẻ em',
      age: 8,
      allergies: ['Hải sản'],
      favorites: ['Gà', 'Trứng', 'Sữa'],
      dislikes: ['Rau đắng', 'Cà chua'],
      dietType: 'Cân bằng',
    },
  ]);

  const [selectedMember, setSelectedMember] = useState<string>('1');

  const currentMember = members.find(m => m.id === selectedMember);

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#E8F8F0] to-[#D4F1E3] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-6 w-6 text-[#2d7a52]" />
              <h1 className="text-2xl text-gray-800">Family Connect</h1>
            </div>
            <p className="text-gray-600 text-sm">
              Quản lý khẩu vị từng thành viên
            </p>
          </div>
          <Button size="sm" className="bg-[#A8E6CF] hover:bg-[#8fd9b8] text-[#1a5c3a]">
            <Plus className="h-4 w-4 mr-1" />
            Thêm
          </Button>
        </div>

        {/* Member Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {members.map((member) => (
            <button
              key={member.id}
              onClick={() => setSelectedMember(member.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-3 rounded-xl transition-all ${
                selectedMember === member.id
                  ? 'bg-white shadow-md'
                  : 'bg-white/60 hover:bg-white/80'
              }`}
            >
              <div className="text-2xl">{member.avatar}</div>
              <div className="text-left">
                <div className="text-sm text-gray-800">{member.name}</div>
                <div className="text-xs text-gray-600">{member.age} tuổi</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {currentMember && (
        <div className="px-6 py-6 space-y-6">
          {/* Profile Summary */}
          <Card className="border border-gray-200 p-6 rounded-xl shadow-sm text-center">
            <div className="text-6xl mb-3">{currentMember.avatar}</div>
            <h2 className="text-xl text-gray-800 mb-1">{currentMember.name}</h2>
            <p className="text-sm text-gray-600 mb-3">{currentMember.role} · {currentMember.age} tuổi</p>
            <Badge className="bg-[#E8F8F0] text-[#2d7a52]">
              {currentMember.dietType}
            </Badge>
          </Card>

          {/* Allergies */}
          {currentMember.allergies.length > 0 && (
            <Card className="bg-red-50 border-red-200 p-4 rounded-xl">
              <div className="flex items-start gap-3">
                <Ban className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="text-gray-800 mb-2">Dị ứng</h3>
                  <div className="flex flex-wrap gap-2">
                    {currentMember.allergies.map((allergy, index) => (
                      <Badge key={index} className="bg-red-500 text-white">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Favorites */}
          <Card className="bg-[#E8F8F0] border-[#A8E6CF] p-4 rounded-xl">
            <div className="flex items-start gap-3">
              <Heart className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-gray-800 mb-2">Thích ăn</h3>
                <div className="flex flex-wrap gap-2">
                  {currentMember.favorites.map((item, index) => (
                    <Badge key={index} className="bg-green-500 text-white">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Dislikes */}
          <Card className="bg-yellow-50 border-yellow-200 p-4 rounded-xl">
            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0">😕</span>
              <div className="flex-1">
                <h3 className="text-gray-800 mb-2">Không thích</h3>
                <div className="flex flex-wrap gap-2">
                  {currentMember.dislikes.map((item, index) => (
                    <Badge key={index} className="bg-yellow-600 text-white">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* AI Recommendations */}
          <Card className="bg-[#FFFBF0] border-[#FFD97D] p-4 rounded-xl">
            <div className="flex gap-3">
              <Star className="h-5 w-5 text-[#8b6914] flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-gray-800 mb-2">Món phù hợp</h3>
                <p className="text-sm text-gray-700">
                  Dựa trên sở thích của {currentMember.name}, AI gợi ý: 
                  <span className="font-semibold"> Gà nướng mật ong, Cá hấp gừng, Canh rau củ</span>
                </p>
              </div>
            </div>
          </Card>

          {/* Edit Button */}
          <Button variant="outline" className="w-full">
            Chỉnh sửa hồ sơ
          </Button>
        </div>
      )}
    </div>
  );
}

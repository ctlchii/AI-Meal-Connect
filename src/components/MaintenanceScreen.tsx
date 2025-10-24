import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { 
  Sparkles, 
  Calendar, 
  PlayCircle, 
  BookOpen, 
  CheckCircle2, 
  Clock,
  Droplets,
  Snowflake,
  Package,
  Lightbulb,
  AlertCircle,
} from 'lucide-react';

interface MaintenanceTask {
  id: string;
  title: string;
  frequency: string;
  lastDone: string;
  nextDue: string;
  completed: boolean;
  icon: string;
  priority: 'high' | 'medium' | 'low';
}

interface StorageTip {
  category: string;
  emoji: string;
  tips: string[];
  color: string;
}

interface EducationalContent {
  id: string;
  title: string;
  type: 'video' | 'article';
  duration?: string;
  thumbnail: string;
  views: string;
}

export function MaintenanceScreen() {
  const [tasks, setTasks] = useState<MaintenanceTask[]>([
    {
      id: '1',
      title: 'Vệ sinh toàn bộ tủ lạnh',
      frequency: 'Mỗi tháng',
      lastDone: '20/09/2025',
      nextDue: '20/11/2025',
      completed: false,
      icon: '🧹',
      priority: 'high',
    },
    {
      id: '2',
      title: 'Kiểm tra & vệ sinh cửa tủ',
      frequency: 'Mỗi tuần',
      lastDone: '18/10/2025',
      nextDue: '25/10/2025',
      completed: true,
      icon: '🚪',
      priority: 'medium',
    },
    {
      id: '3',
      title: 'Làm sạch ngăn đá',
      frequency: '2 tuần/lần',
      lastDone: '10/10/2025',
      nextDue: '24/10/2025',
      completed: true,
      icon: '❄️',
      priority: 'medium',
    },
    {
      id: '4',
      title: 'Kiểm tra nhiệt độ tủ lạnh',
      frequency: 'Mỗi tuần',
      lastDone: '22/10/2025',
      nextDue: '29/10/2025',
      completed: false,
      icon: '🌡️',
      priority: 'low',
    },
  ]);

  const storageTips: StorageTip[] = [
    {
      category: 'Rau củ',
      emoji: '🥬',
      color: 'from-green-500 to-emerald-500',
      tips: [
        'Bọc rau trong giấy ẩm để giữ độ tươi lâu hơn',
        'Tách riêng rau ăn lá và rau củ quả',
        'Không rửa rau trước khi bảo quản',
        'Để rau ở nhiệt độ 4-7°C',
      ],
    },
    {
      category: 'Thịt cá',
      emoji: '🍗',
      color: 'from-red-500 to-orange-500',
      tips: [
        'Bảo quản thịt sống ở ngăn đông (-18°C)',
        'Dùng hộp kín hoặc túi zip để tránh nhiễm khuẩn',
        'Thịt đã rã đông không nên đông lại',
        'Thịt tươi nên dùng trong 1-2 ngày',
      ],
    },
    {
      category: 'Sữa & Trứng',
      emoji: '🥛',
      color: 'from-blue-500 to-cyan-500',
      tips: [
        'Để sữa ở ngăn trong, không để ở cửa tủ',
        'Trứng để đầu nhọn hướng xuống',
        'Không rửa trứng trước khi bảo quản',
        'Sữa tươi mở nắp dùng trong 3-5 ngày',
      ],
    },
    {
      category: 'Trái cây',
      emoji: '🍎',
      color: 'from-yellow-500 to-orange-500',
      tips: [
        'Một số trái cây không nên để tủ lạnh (chuối, xoài xanh)',
        'Tách riêng trái cây chín và xanh',
        'Bảo quản trong túi có lỗ thông khí',
        'Rửa sạch trước khi ăn, không rửa trước khi cất',
      ],
    },
  ];

  const educationalContent: EducationalContent[] = [
    {
      id: '1',
      title: 'Cách vệ sinh tủ lạnh đúng cách trong 10 phút',
      type: 'video',
      duration: '10:23',
      thumbnail: '🎥',
      views: '12.5K',
    },
    {
      id: '2',
      title: 'Mẹo sắp xếp tủ lạnh khoa học tiết kiệm điện',
      type: 'video',
      duration: '7:45',
      thumbnail: '📺',
      views: '8.2K',
    },
    {
      id: '3',
      title: 'Bí quyết bảo quản thực phẩm tươi lâu',
      type: 'article',
      thumbnail: '📖',
      views: '15.3K',
    },
    {
      id: '4',
      title: 'Nhiệt độ tủ lạnh chuẩn cho từng loại thực phẩm',
      type: 'article',
      thumbnail: '📝',
      views: '6.7K',
    },
  ];

  const handleToggleTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const progressPercentage = (completedTasks / tasks.length) * 100;

  const getPriorityBadge = (priority: MaintenanceTask['priority']) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-700 border-red-200 text-xs">Quan trọng</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 text-xs">Trung bình</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">Thấp</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-blue-50 to-white pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center text-2xl shadow-lg">
                ✨
              </div>
              <div>
                <h1 className="font-semibold text-gray-900">Bảo trì thông minh</h1>
                <p className="text-xs text-gray-600">Giữ tủ lạnh luôn sạch sẽ</p>
              </div>
            </div>
            <Badge className="bg-teal-100 text-teal-700 border-teal-200">
              <Sparkles className="h-3 w-3 mr-1" />
              AI Tips
            </Badge>
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <Card className="p-4 rounded-2xl bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-semibold text-gray-900">Tiến độ bảo trì tháng này</h3>
              <p className="text-sm text-gray-600">{completedTasks}/{tasks.length} nhiệm vụ hoàn thành</p>
            </div>
            <div className="text-3xl">{progressPercentage === 100 ? '🎉' : '📊'}</div>
          </div>
          <Progress value={progressPercentage} className="h-3 bg-white" />
        </Card>
      </div>

      {/* Tabs */}
      <div className="max-w-2xl mx-auto px-4 pb-4">
        <Tabs defaultValue="tasks" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white rounded-2xl p-1 shadow-sm">
            <TabsTrigger value="tasks" className="rounded-xl">
              <CheckCircle2 className="h-4 w-4 mr-1.5" />
              Nhiệm vụ
            </TabsTrigger>
            <TabsTrigger value="tips" className="rounded-xl">
              <Lightbulb className="h-4 w-4 mr-1.5" />
              Mẹo hay
            </TabsTrigger>
            <TabsTrigger value="learn" className="rounded-xl">
              <BookOpen className="h-4 w-4 mr-1.5" />
              Học hỏi
            </TabsTrigger>
          </TabsList>

          {/* Tasks Tab */}
          <TabsContent value="tasks" className="mt-4 space-y-3">
            {/* AI Smart Suggestion */}
            <Card className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-purple-900 mb-1">Gợi ý từ AI</h4>
                  <p className="text-sm text-purple-800 leading-relaxed">
                    Tủ lạnh của bạn đã có 45 món ăn trong 2 tuần qua. Nên vệ sinh toàn bộ để đảm bảo vệ sinh an toàn thực phẩm nhé! 🧼
                  </p>
                </div>
              </div>
            </Card>

            {/* Task List */}
            {tasks.map((task) => (
              <Card key={task.id} className={`p-4 rounded-2xl border-gray-200 shadow-sm ${task.completed ? 'bg-gray-50' : 'bg-white'}`}>
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={task.completed}
                    onCheckedChange={() => handleToggleTask(task.id)}
                    className="mt-1 rounded-md"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{task.icon}</span>
                      <h4 className={`font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {task.title}
                      </h4>
                      {getPriorityBadge(task.priority)}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{task.frequency}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Hẹn: {task.nextDue}</span>
                      </div>
                    </div>
                    {task.completed && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs text-green-600">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Hoàn thành lần cuối: {task.lastDone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips" className="mt-4 space-y-3">
            {storageTips.map((tip, idx) => (
              <Card key={idx} className="overflow-hidden rounded-2xl border-gray-200 shadow-sm">
                <div className={`bg-gradient-to-r ${tip.color} p-4`}>
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-2xl">{tip.emoji}</span>
                    <h3 className="font-semibold">{tip.category}</h3>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  {tip.tips.map((t, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700 leading-relaxed">{t}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}

            {/* Temperature Guide */}
            <Card className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
              <div className="flex items-start gap-3 mb-3">
                <Snowflake className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Nhiệt độ chuẩn</h4>
                  <p className="text-sm text-blue-800">Hướng dẫn nhiệt độ bảo quản tối ưu</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-white rounded-xl p-3">
                  <span className="text-sm text-gray-700">Ngăn chính (Rau, trứng, sữa)</span>
                  <Badge className="bg-blue-100 text-blue-700">2-4°C</Badge>
                </div>
                <div className="flex justify-between items-center bg-white rounded-xl p-3">
                  <span className="text-sm text-gray-700">Ngăn mát (Thịt, cá tươi)</span>
                  <Badge className="bg-blue-100 text-blue-700">0-2°C</Badge>
                </div>
                <div className="flex justify-between items-center bg-white rounded-xl p-3">
                  <span className="text-sm text-gray-700">Ngăn đông (Thịt dự trữ)</span>
                  <Badge className="bg-blue-100 text-blue-700">-18°C</Badge>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Learn Tab */}
          <TabsContent value="learn" className="mt-4 space-y-3">
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-orange-900 mb-1">Trung tâm học hỏi</h4>
                  <p className="text-sm text-orange-800">
                    Khám phá các mẹo, hướng dẫn và video hữu ích để sử dụng tủ lạnh hiệu quả nhất!
                  </p>
                </div>
              </div>
            </div>

            {educationalContent.map((content) => (
              <Card key={content.id} className="p-4 rounded-2xl border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-100 to-yellow-100 flex items-center justify-center text-3xl flex-shrink-0">
                    {content.thumbnail}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {content.type === 'video' ? (
                        <Badge className="bg-red-100 text-red-700 border-red-200 text-xs">
                          <PlayCircle className="h-3 w-3 mr-1" />
                          Video
                        </Badge>
                      ) : (
                        <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs">
                          <BookOpen className="h-3 w-3 mr-1" />
                          Bài viết
                        </Badge>
                      )}
                      {content.duration && (
                        <span className="text-xs text-gray-600">{content.duration}</span>
                      )}
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
                      {content.title}
                    </h4>
                    <p className="text-xs text-gray-600">👁️ {content.views} lượt xem</p>
                  </div>
                  <Button size="sm" variant="outline" className="rounded-xl flex-shrink-0">
                    <PlayCircle className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

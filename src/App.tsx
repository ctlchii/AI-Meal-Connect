import { useState } from 'react';
import { Home, Package, ChefHat, Settings, ShoppingCart, Calendar, Users, Heart, Sparkles, AlertTriangle, MessageCircle, Wrench } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import OnboardingScreen from './components/OnboardingScreen';
import HomeScreen from './components/HomeScreen';
import PantryScreen from './components/PantryScreen';
import MealGeneratorScreen from './components/MealGeneratorScreen';
import SaveFoodScreen from './components/SaveFoodScreen';
import ShoppingCartScreen from './components/ShoppingCartScreen';
import FamilyConnectScreen from './components/FamilyConnectScreen';
import MealPlanScreen from './components/MealPlanScreen';
import HealthDashboardScreen from './components/HealthDashboardScreen';
import SettingsScreen from './components/SettingsScreen';
import { VoiceChatAssistantScreen } from './components/VoiceChatAssistantScreen';
import { HouseholdScreen } from './components/HouseholdScreen';
import { MaintenanceScreen } from './components/MaintenanceScreen';
import { MealPlanProvider } from './components/MealPlanContext';
import { FloatingChatWidget } from './components/FloatingChatWidget';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isOnboarded, setIsOnboarded] = useState(false);

  if (!isOnboarded) {
    return <OnboardingScreen onComplete={() => setIsOnboarded(true)} />;
  }

  return (
    <MealPlanProvider>
      <div className="flex flex-col h-screen bg-[#FAFAFA] overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'home' && <HomeScreen onNavigate={setActiveTab} />}
        {activeTab === 'pantry' && <PantryScreen />}
        {activeTab === 'meal-generator' && <MealGeneratorScreen />}
        {activeTab === 'save-food' && <SaveFoodScreen />}
        {activeTab === 'shopping' && <ShoppingCartScreen />}
        {activeTab === 'family' && <FamilyConnectScreen />}
        {activeTab === 'meal-plan' && <MealPlanScreen />}
        {activeTab === 'health' && <HealthDashboardScreen />}
        {activeTab === 'settings' && <SettingsScreen />}
        {activeTab === 'voice-chat' && <VoiceChatAssistantScreen />}
        {activeTab === 'household' && <HouseholdScreen />}
        {activeTab === 'maintenance' && <MaintenanceScreen />}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-lg mx-auto px-1">
          <div className="grid grid-cols-5 gap-0.5 py-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                activeTab === 'home'
                  ? 'bg-[#E8F8F0] text-[#2d7a52]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Home className="h-5 w-5 mb-1" strokeWidth={activeTab === 'home' ? 2.5 : 2} />
              <span className="text-xs">Trang chủ</span>
            </button>

            <button
              onClick={() => setActiveTab('pantry')}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                activeTab === 'pantry'
                  ? 'bg-[#E8F8F0] text-[#2d7a52]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Package className="h-5 w-5 mb-1" strokeWidth={activeTab === 'pantry' ? 2.5 : 2} />
              <span className="text-xs">Tủ lạnh</span>
            </button>

            <button
              onClick={() => setActiveTab('meal-generator')}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                activeTab === 'meal-generator'
                  ? 'bg-[#FFF4E0] text-[#8b6914]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Sparkles className="h-5 w-5 mb-1" strokeWidth={activeTab === 'meal-generator' ? 2.5 : 2} />
              <span className="text-xs">AI Chef</span>
            </button>

            <button
              onClick={() => setActiveTab('meal-plan')}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                activeTab === 'meal-plan'
                  ? 'bg-[#FFFBF0] text-[#8b6914]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Calendar className="h-5 w-5 mb-1" strokeWidth={activeTab === 'meal-plan' ? 2.5 : 2} />
              <span className="text-xs">Lịch ăn</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                activeTab === 'settings'
                  ? 'bg-[#E8F8F0] text-[#2d7a52]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Settings className="h-5 w-5 mb-1" strokeWidth={activeTab === 'settings' ? 2.5 : 2} />
              <span className="text-xs">Cài đặt</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Floating Action Menu */}
      <div className="fixed bottom-24 right-4 sm:right-6 flex flex-col gap-2">
        {/* Maintenance - NEW */}
        <button
          onClick={() => setActiveTab('maintenance')}
          className="w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all"
          title="Bảo trì"
        >
          <Wrench className="h-6 w-6" />
        </button>
        
        {/* Household - NEW */}
        <button
          onClick={() => setActiveTab('household')}
          className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all"
          title="Gia đình"
        >
          <Users className="h-6 w-6" />
        </button>

        <div className="border-t border-gray-300 my-1"></div>
        
        <button
          onClick={() => setActiveTab('save-food')}
          className="w-12 h-12 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all"
          title="Tiết kiệm thực phẩm"
        >
          <AlertTriangle className="h-6 w-6" />
        </button>
        <button
          onClick={() => setActiveTab('shopping')}
          className="w-12 h-12 bg-[#FFD97D] hover:bg-[#ffd164] text-gray-800 rounded-full shadow-lg flex items-center justify-center transition-all"
          title="Giỏ hàng"
        >
          <ShoppingCart className="h-6 w-6" />
        </button>
        <button
          onClick={() => setActiveTab('health')}
          className="w-12 h-12 bg-purple-500 hover:bg-purple-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all"
          title="Sức khỏe"
        >
          <Heart className="h-6 w-6" />
        </button>
      </div>

      {/* Toast Notifications */}
      <Toaster position="top-center" richColors />

      {/* Floating Chat Widget - Global AI Assistant */}
      <FloatingChatWidget />
    </div>
    </MealPlanProvider>
  );
}

import { useState } from 'react';
import { Brain, User, MessageCircle, BookOpen, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Profile from './Profile';
import Chat from './Chat';
import Diary from './Diary';

type Tab = 'profile' | 'chat' | 'diary';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  const tabs = [
    { id: 'profile' as Tab, name: 'Profile', icon: User },
    { id: 'chat' as Tab, name: 'Chat', icon: MessageCircle },
    { id: 'diary' as Tab, name: 'Diary', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Brain className="w-8 h-8 text-emerald-600" />
              <div>
                <span className="text-xl font-bold text-gray-900">MindBuddy</span>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-emerald-600 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all ${
                      activeTab === tab.id
                        ? 'border-b-2 border-emerald-600 text-emerald-600 bg-emerald-50'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="hidden sm:inline">{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'profile' && <Profile />}
            {activeTab === 'chat' && <Chat />}
            {activeTab === 'diary' && <Diary />}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { LogOut, Plus, Trash2, MessageSquare, Briefcase, Code2, User, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: msgData } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
      const { data: projData } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      const { data: skillData } = await supabase.from('skills').select('*').order('created_at', { ascending: false });
      
      setMessages(msgData || []);
      setProjects(projData || []);
      setSkills(skillData || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const deleteMessage = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa tin nhắn này?')) {
      await supabase.from('messages').delete().eq('id', id);
      fetchData();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full z-20">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold">A</div>
            <span className="font-bold text-gray-900">Admin Panel</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'messages', label: 'Tin nhắn', icon: <MessageSquare size={20} /> },
              { id: 'projects', label: 'Dự án', icon: <Briefcase size={20} /> },
              { id: 'skills', label: 'Kỹ năng', icon: <Code2 size={20} /> },
              { id: 'profile', label: 'Thông tin', icon: <User size={20} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id ? 'bg-primary-50 text-primary-600 shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">
              {activeTab === 'messages' && 'Quản lý tin nhắn'}
              {activeTab === 'projects' && 'Quản lý dự án'}
              {activeTab === 'skills' && 'Quản lý kỹ năng'}
              {activeTab === 'profile' && 'Cài đặt thông tin'}
            </h1>
            <div className="flex items-center gap-2 text-sm text-gray-400 mt-2 font-medium uppercase tracking-wider">
              <span>Admin</span>
              <ChevronRight size={14} />
              <span className="text-primary-600">{activeTab}</span>
            </div>
          </div>

          {activeTab !== 'messages' && activeTab !== 'profile' && (
            <button className="px-6 py-3 bg-primary-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-primary-700 shadow-lg shadow-primary-200 transition-all hover:-translate-y-1">
              <Plus size={20} />
              Thêm mới
            </button>
          )}
        </header>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-12 h-12 border-4 border-gray-100 border-t-primary-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {activeTab === 'messages' && (
              <div className="grid grid-cols-1 gap-4">
                {messages.length === 0 ? (
                  <div className="p-12 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100">
                    <p className="text-gray-400 font-medium">Chưa có tin nhắn nào.</p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div key={msg.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex justify-between items-start gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-gray-900">{msg.sender_name}</h3>
                          <span className="text-sm text-gray-400">•</span>
                          <span className="text-sm text-gray-500">{new Date(msg.created_at).toLocaleDateString('vi-VN')}</span>
                        </div>
                        <p className="text-primary-600 text-sm font-bold mb-3">{msg.sender_email}</p>
                        <p className="text-gray-600 leading-relaxed">{msg.content}</p>
                      </div>
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="p-3 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {/* Project management items would go here */}
                 <div className="p-12 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100 col-span-full">
                    <p className="text-gray-400 font-medium">Tính năng quản lý đang được phát triển.</p>
                 </div>
              </div>
            )}

            {/* Other tabs placeholder */}
            {(activeTab === 'skills' || activeTab === 'profile') && (
               <div className="p-20 text-center bg-white rounded-5xl border-2 border-dashed border-gray-100">
                  <p className="text-gray-400 font-medium italic">Vui lòng sử dụng Supabase Dashboard để cập nhật trực tiếp nội dung này.</p>
               </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
